# -*- coding: utf-8 -*-
"""Ambil DRAFT daftar beasiswa dari listing INDBeasiswa (indbeasiswa.com).

Keluaran: JSON berisi fakta kartu listing saja (judul, penyelenggara,
jenjang, lokasi, deadline, URL detail). Draft ini TIDAK otomatis terbit:
kurasi manual wajib membuat ringkasan sendiri, memetakan jenjang/kategori,
dan memverifikasi tanggal + link resmi di situs penyelenggara sebelum
masuk ke data.js.

API REST WordPress situs ini menolak akses publik (401), jadi yang dibaca
adalah halaman listing HTML /page/N/. Tiap kartu listing berbentuk
<article class="beasiswa-card"> dengan h3.beasiswa-title, atribut
data-deadline-date, dan div beasiswa-penyelenggara/-lokasi/-jenjang/-deadline.

Contoh:
    python tools/scrape_indbeasiswa.py --pages 3
    python tools/scrape_indbeasiswa.py --pages 1 --out data/contoh.json
"""
import argparse
import html as htmlmod
import json
import re
import time
import urllib.request
from datetime import date
from pathlib import Path

BASE = "https://indbeasiswa.com"
UA = ("Mozilla/5.0 (compatible; beasiswa-publik-curator/1.0; "
      "+https://github.com/jackyjeky/beasiswa-publik)")
CARD_RE = re.compile(r'<article[^>]*class="[^"]*beasiswa-card[^"]*"[^>]*>(.*?)</article>', re.S | re.I)
TITLE_RE = re.compile(r'<h3[^>]*class="[^"]*beasiswa-title[^"]*"[^>]*>(.*?)</h3>', re.S | re.I)
DETAIL_RE = re.compile(r'href="(https://indbeasiswa\.com/([a-z0-9][a-z0-9\-]*)/)"', re.I)
DATE_ATTR_RE = re.compile(r'data-deadline-date="(\d{4}-\d{2}-\d{2})"')
FIELD_RES = {
    "org": re.compile(r'class="[^"]*beasiswa-penyelenggara[^"]*"[^>]*>(.*?)</div>', re.S | re.I),
    "lokasi": re.compile(r'class="[^"]*beasiswa-lokasi[^"]*"[^>]*>(.*?)</div>', re.S | re.I),
    "jenjang": re.compile(r'class="[^"]*beasiswa-jenjang[^"]*"[^>]*>(.*?)</div>', re.S | re.I),
    "deadline_raw": re.compile(r'class="[^"]*beasiswa-deadline[^"]*"[^>]*>(.*?)</div>', re.S | re.I),
}
EMOJI_RE = re.compile(r"[\U0001F000-\U0001FAFF☀-➿\ufe0f]")


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="replace")


def fetch_page(page: int, reference_title: str = "") -> str:
    """Ambil satu halaman listing dengan jeda sopan + deteksi pengulangan.

    Server pernah menyajikan halaman pertama berulang saat request terlalu
    rapat (throttling), jadi: pakai URL kanonik /page/N/, jeda 1,2 detik,
    dan bila judul kartu pertama sama dengan halaman referensi, tunggu lalu
    coba sekali lagi.
    """
    url = BASE + "/" if page == 1 else f"{BASE}/page/{page}/"
    html = fetch(url)
    if reference_title and page > 1:
        cards = parse_listing(html, "9999-12-31")
        first_title = next(iter(cards.values()), {}).get("title", "") if cards else ""
        if first_title and first_title == reference_title:
            time.sleep(5)
            html = fetch(url)
    return html


def clean(fragment: str) -> str:
    text = re.sub(r"<[^>]+>", " ", fragment)
    text = htmlmod.unescape(text)
    text = EMOJI_RE.sub(" ", text)
    return re.sub(r"\s+", " ", text).strip()


def first_field(pattern, block: str) -> str:
    m = pattern.search(block)
    return clean(m.group(1)) if m else ""


MONTHS_ID = {
    "januari": 1, "jan": 1, "februari": 2, "feb": 2, "maret": 3, "mar": 3,
    "april": 4, "apr": 4, "mei": 5, "juni": 6, "jun": 6, "juli": 7, "jul": 7,
    "agustus": 8, "agu": 8, "september": 9, "sep": 9, "oktober": 10, "okt": 10,
    "november": 11, "nov": 11, "desember": 12, "des": 12,
}
TITLE_DEADLINE_RE = re.compile(r"\s*\(Deadline:\s*([^)]+)\)\s*$", re.I)


def parse_id_date(text: str):
    """'8 Juli 2026' / '15 Nov 2025' / '03/01/2027' / '2027-01-03' -> ISO atau ''."""
    if not text:
        return ""
    m = re.search(r"(\d{4})-(\d{2})-(\d{2})", text)
    if m:
        return text[m.start():m.end()]
    m = re.search(r"(\d{1,2})/(\d{1,2})/(\d{4})", text)
    if m:
        return f"{m.group(3)}-{int(m.group(2)):02d}-{int(m.group(1)):02d}"
    m = re.search(r"(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})", text)
    if m and m.group(2).lower() in MONTHS_ID:
        return f"{m.group(3)}-{MONTHS_ID[m.group(2).lower()]:02d}-{int(m.group(1)):02d}"
    return ""


def parse_listing(page_html: str, today_iso: str):
    found = {}
    for block in CARD_RE.findall(page_html):
        title = first_field(TITLE_RE, block)
        detail = DETAIL_RE.search(block)
        if not title or not detail:
            continue
        url, slug = detail.group(1), detail.group(2)
        # deadline: atribut > teks div deadline > teks "(Deadline: ...)" di judul
        # (kartu generasi transisi hanya punya yang terakhir)
        deadline_iso = ""
        date_m = DATE_ATTR_RE.search(block)
        if date_m:
            deadline_iso = date_m.group(1)
        if not deadline_iso:
            deadline_iso = parse_id_date(first_field(FIELD_RES["deadline_raw"], block))
        title_deadline = TITLE_DEADLINE_RE.search(title)
        if not deadline_iso and title_deadline:
            deadline_iso = parse_id_date(title_deadline.group(1))
        if not deadline_iso:
            continue  # kartu lama tanpa deadline di listing: tidak bisa disaring dari sini
        title = TITLE_DEADLINE_RE.sub("", title).strip()
        jenjang = first_field(FIELD_RES["jenjang"], block)
        jenjang = re.sub(r"^Jenjang:\s*", "", jenjang).strip()
        found[slug] = {
            "slug": slug,
            "title": title,
            "org": first_field(FIELD_RES["org"], block),
            "jenjang": jenjang,
            "lokasi": first_field(FIELD_RES["lokasi"], block),
            "detail_url": url,
            "deadline": deadline_iso,
            "deadline_raw": first_field(FIELD_RES["deadline_raw"], block),
            "expired_as_of_check": deadline_iso < today_iso,
            "confidence": "perlu-cek",
            "source": "INDBeasiswa (listing) — verifikasi di situs resmi penyelenggara",
            "checked": today_iso,
            "status": "draft — belum dikurasi, jangan terbitkan apa adanya",
        }
    return found


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--pages", type=int, default=3, help="jumlah halaman listing (default 3)")
    ap.add_argument("--out", default="data/indbeasiswa-draft.json", help="berkas JSON keluaran")
    args = ap.parse_args()

    today_iso = date.today().isoformat()
    merged = {}
    reference_title = ""
    for page in range(1, args.pages + 1):
        url = BASE + "/" if page == 1 else f"{BASE}/page/{page}/"
        print(f"mengambil {url}", flush=True)
        try:
            page_html = fetch_page(page, reference_title)
        except Exception as exc:  # satu halaman gagal tidak menggugurkan sisanya
            print(f"  gagal halaman {page}: {exc}", flush=True)
            time.sleep(3)
            continue
        parsed = parse_listing(page_html, today_iso)
        if page == 1 and parsed:
            reference_title = next(iter(parsed.values())).get("title", "")
        merged.update(parsed)
        time.sleep(1.2)

    items = sorted(merged.values(), key=lambda x: (x["deadline"], x["slug"]))
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({
        "generated": today_iso,
        "count": len(items),
        "items": items,
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    live = sum(1 for i in items if not i["expired_as_of_check"])
    print(f"selesai: {len(items)} draft ({live} deadline masih di depan) -> {out}")


if __name__ == "__main__":
    main()
