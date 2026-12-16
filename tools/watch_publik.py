# -*- coding: utf-8 -*-
"""Watcher digest beasiswa-publik — ALERT saja, tidak pernah auto-publish.

Yang diperiksa:
  1. Tautan link/info tiap entri (mati vs terblokir bot dibedakan).
  2. Entri basi: checked > 45 hari.
  3. Tenggat <= 14 hari ke depan (info).
  4. Kandidat baru dari 2 halaman terbaru listing INDBeasiswa
     (slug berdeadline masa depan yang belum ada di data.js).

Keluaran: watch/laporan.md. Exit 10 bila ada temuan (tautan mati /
kandidat baru / entri basi), workflow lalu membuat/mengomentari Issue.
Manusia tetap yang memutuskan perubahan data (lihat PROTOCOL.md).
"""
import importlib.util
import json
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPORT = ROOT / "watch" / "laporan.md"
UA = ("Mozilla/5.0 (compatible; beasiswa-publik-watcher/1.0; "
      "+https://github.com/jackyjeky/beasiswa-publik)")


def load_data():
    text = (ROOT / "data.js").read_text(encoding="utf-8")
    sep = text.index("window.BEASISWA = ")
    return json.loads(text[sep + len("window.BEASISWA = "):].strip().rstrip(";"))


def load_scraper():
    spec = importlib.util.spec_from_file_location("scrape_ind", ROOT / "tools" / "scrape_indbeasiswa.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def probe(url):
    """Kembalikan (kategori, detail): ok|blocked|dead."""
    req = urllib.request.Request(url, headers={"User-Agent": UA}, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return ("ok", str(resp.status)) if resp.status < 400 else ("dead", str(resp.status))
    except urllib.error.HTTPError as e:
        if e.code in (401, 403, 429):
            return ("blocked", str(e.code))
        return ("dead", str(e.code))
    except Exception as e:  # DNS, timeout, TLS, dll.
        return ("dead", type(e).__name__)


def main():
    today = date.today()
    data = load_data()

    dead, blocked = [], []
    seen_urls = {}
    for s in data:
        for field in ("link", "info"):
            url = s.get(field)
            if not url or url in seen_urls:
                continue
            seen_urls[url] = s["id"]
            cat, detail = probe(url)
            if cat == "dead":
                dead.append((s["id"], field, url, detail))
            elif cat == "blocked":
                blocked.append((s["id"], field, url, detail))
            time.sleep(0.3)

    stale = []
    upcoming = []
    for s in data:
        try:
            checked = date.fromisoformat(s["checked"])
        except Exception:
            continue
        if (today - checked).days > 45:
            stale.append((s["id"], s["checked"], (today - checked).days))
        if s.get("deadline"):
            d = date.fromisoformat(s["deadline"])
            if 0 <= (d - today).days <= 14:
                upcoming.append((s["id"], s["deadline"], (d - today).days))

    candidates = []
    try:
        mod = load_scraper()
        # slug INDBeasiswa yang sudah dikurasi (sebagian entri tidak menaut
        # halaman IND-nya karena link/info langsung ke situs resmi)
        known_slugs = {
            "beasiswa-aws", "beasiswa-pelatihan-ai", "beasiswa-arab-saudi-kaust",
            "beasiswa-sma-unggulan", "sekolah-cendekia-baznas", "beasiswa-stem-afs",
            "beasiswa-hansen-leadership", "beasiswa-s2-qatar-doha-institute",
            "arryman-scholarship", "beasiswa-jis", "beasiswa-fulbright",
            "beasiswa-penelitian-orangutan", "nrc-fellowship", "beasiswa-guru-fdai",
            "beasiswa-s3-austria", "beasiswa-taiwan-icdf",
        }
        for s in data:
            for url in (s.get("link") or "", s.get("info") or ""):
                m = re.search(r"indbeasiswa\.com/([a-z0-9][a-z0-9\-]*)/", url)
                if m:
                    known_slugs.add(m.group(1))
        found = {}
        ref = ""
        for page in (1, 2):
            parsed = mod.parse_listing(mod.fetch_page(page, ref), today.isoformat())
            if page == 1 and parsed:
                ref = next(iter(parsed.values())).get("title", "")
            found.update(parsed)
            time.sleep(1.2)
        candidates = [v for slug, v in sorted(found.items())
                      if slug not in known_slugs and not v["expired_as_of_check"]]
    except Exception as e:
        candidates = []
        print(f"cek INDBeasiswa gagal (diabaikan): {e}", file=sys.stderr)

    lines = [
        "# Digest watcher beasiswa-publik",
        "",
        f"Diperiksa: {today.isoformat()} — laporan otomatis, bukan perubahan data.",
        "",
    ]
    findings = 0
    if dead:
        findings += 1
        lines += ["## Tautan mati (perlu tindakan)", ""]
        lines += [f"- `{eid}` ({field}) HTTP {det}: {url}" for eid, field, url, det in dead] + [""]
    if candidates:
        findings += 1
        lines += ["## Kandidat baru dari INDBeasiswa (belum dikurasi)", ""]
        lines += [f"- Deadline {c['deadline']}: [{c['title']}]({c['detail_url']}) — {c['org'] or 'penyelenggara lihat detail'}"
                  for c in candidates] + [""]
    if stale:
        findings += 1
        lines += ["## Entri belum dicek ulang > 45 hari", ""]
        lines += [f"- `{eid}` terakhir dicek {chk} ({n} hari lalu)" for eid, chk, n in stale] + [""]
    if upcoming:
        lines += ["## Tenggat ≤ 14 hari (info)", ""]
        lines += [f"- `{eid}` pada {d} ({n} hari lagi)" for eid, d, n in upcoming] + [""]
    if blocked:
        lines += ["## Terblokir bot (403/429) — cek manual bila ragu", ""]
        lines += [f"- `{eid}` ({field}): {url}" for eid, field, url, det in blocked] + [""]
    if not findings:
        lines += ["Tidak ada temuan yang perlu tindakan. Tautan hidup, tidak ada kandidat baru, tidak ada entri basi > 45 hari.", ""]

    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text("\n".join(lines), encoding="utf-8")
    print(f"tautan mati={len(dead)} terblokir={len(blocked)} basi={len(stale)} kandidat={len(candidates)} tenggat≤14h={len(upcoming)}")
    return 10 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
