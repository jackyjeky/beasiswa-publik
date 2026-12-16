# -*- coding: utf-8 -*-
"""Validator skema data.js — jalan di lokal & GitHub Actions tiap push.

Keluar 0 bila semua entri valid, 1 bila ada masalah (daftarnya dicetak).
Aturan ditegakkan dari skema di kepala data.js.
"""
import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "data.js"

JENJANG_ENUM = {"calon", "sma", "diploma", "s1", "s2", "s3", "umum"}
KATEGORI_ENUM = {"pemerintah", "swasta", "kampus", "exchange", "afirmasi", "fellowship", "pelatihan", "magang"}
CONF_ENUM = {"pasti", "perlu-cek", "perkiraan", "belum-diumumkan"}
ENGLISH_ENUM = {"none", "itp", "ibt", "det", "unknown"}
DANA_ENUM = {"penuh", "parsial", "gratis"}
WILAYAH_ENUM = {"dn", "ln"}
ISO_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
REQUIRED = ["id", "name", "org", "jenjang", "jenjangKeys", "kategori", "scope", "wilayahKeys",
            "dana", "danaKey", "deadlineLabel", "confidence", "benefit", "english",
            "desc", "req", "note", "link", "info", "source", "checked"]


def load():
    text = DATA_JS.read_text(encoding="utf-8")
    meta_start = text.index("window.BEASISWA_META = ") + len("window.BEASISWA_META = ")
    sep = text.index("window.BEASISWA = ", meta_start)
    meta_raw = text[meta_start:sep].strip().rstrip(";").strip()
    data_raw = text[sep + len("window.BEASISWA = "):].strip().rstrip(";").strip()
    return json.loads(meta_raw), json.loads(data_raw)


def check_iso(errors, label, value):
    if value is None:
        return
    if not isinstance(value, str) or not ISO_RE.match(value):
        errors.append(f"{label}: format harus YYYY-MM-DD, dapat {value!r}")
        return
    try:
        date.fromisoformat(value)
    except ValueError:
        errors.append(f"{label}: tanggal tidak valid {value!r}")


def main():
    meta, data = load()
    errors = []
    if not isinstance(data, list) or not data:
        print("data.js: BEASISWA harus array tidak kosong")
        return 1

    ids, names = set(), set()
    for i, s in enumerate(data):
        label = s.get("id") or f"entri#{i}"
        for field in REQUIRED:
            if field not in s or s[field] in ("", None, []):
                errors.append(f"{label}: field wajib kosong/hilang: {field}")
        if s.get("id") in ids:
            errors.append(f"{label}: id duplikat")
        ids.add(s.get("id"))
        key_name = (s.get("name") or "").lower()
        if key_name in names:
            errors.append(f"{label}: nama program duplikat")
        names.add(key_name)

        jk = s.get("jenjangKeys") or []
        if not jk or not set(jk) <= JENJANG_ENUM:
            errors.append(f"{label}: jenjangKeys di luar enum: {jk!r}")
        wk = s.get("wilayahKeys") or []
        if not wk or not set(wk) <= WILAYAH_ENUM:
            errors.append(f"{label}: wilayahKeys di luar enum: {wk!r}")
        if s.get("kategori") not in KATEGORI_ENUM:
            errors.append(f"{label}: kategori tidak dikenal: {s.get('kategori')!r}")
        if s.get("confidence") not in CONF_ENUM:
            errors.append(f"{label}: confidence tidak dikenal: {s.get('confidence')!r}")
        if s.get("english") not in ENGLISH_ENUM:
            errors.append(f"{label}: english tidak dikenal: {s.get('english')!r}")
        if s.get("danaKey") not in DANA_ENUM:
            errors.append(f"{label}: danaKey tidak dikenal: {s.get('danaKey')!r}")
        if s.get("effort") not in (None, 1, 2, 3, 4, 5):
            errors.append(f"{label}: effort harus 1-5 atau null")

        for f in ("deadline", "from", "to", "checked", "added"):
            check_iso(errors, f"{label}.{f}", s.get(f))
        if s.get("confidence") == "pasti" and not s.get("deadline"):
            errors.append(f"{label}: confidence pasti wajib punya deadline")
        if s.get("deadline") is None and s.get("confidence") == "perkiraan" and not (s.get("from") and s.get("to")):
            errors.append(f"{label}: confidence perkiraan wajib punya from+to")
        for f in ("link", "info"):
            v = s.get(f) or ""
            if not v.startswith("https://"):
                errors.append(f"{label}.{f}: harus URL https://, dapat {v!r}")
        # CTA utama (link) dilarang ke agregator pihak ketiga — itu info sekunder
        link_host = re.sub(r"^https://([^/]+).*$", r"\1", s.get("link") or "")
        if re.search(r"(codira\.id|indbeasiswa\.com|luarkampus\.id|schoters\.com)$", link_host) or link_host == "s.id":
            errors.append(f"{label}.link: CTA utama tidak boleh ke agregator ({link_host}) — taruh di info")

    if errors:
        print(f"VALIDASI GAGAL ({len(errors)} masalah):")
        for e in errors:
            print(" -", e)
        return 1
    print(f"OK: {len(data)} entri valid (META.checked={meta.get('checked')})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
