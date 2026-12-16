# Beasiswa Publik

Direktori pencarian beasiswa Indonesia untuk umum: cari, saring berdasarkan jenjang/kategori/status, lihat syarat dan manfaat, simpan yang diminati, dan ikuti tenggatnya lewat kalender.

Situs ini agregator kurasi, bukan situs resmi penyelenggara. Setiap entri menaut ke sumber resmi dan mencantumkan tanggal pemeriksaan terakhir &mdash; selalu verifikasi syarat dan jadwal di tautan resmi sebelum mendaftar.

**Versi online:** https://jackyjeky.github.io/beasiswa-publik/

## Sumber data

- Situs resmi penyelenggara (tanggal hanya masuk bila tertulis di sumber resmi/pengumuman kampus).
- [Pameran Kampus](https://kampus.codira.id/beasiswa) &mdash; 737 beasiswa di 145 PTN, dihimpun 12&ndash;13 November 2026.
- [INDBeasiswa](https://indbeasiswa.com) &mdash; media info beasiswa sejak 2015 (1.298 posting per 16 Desember 2026). Dipakai sebagai petunjuk program terbaru; entri dari sini bertanda `perlu-cek` sampai diverifikasi di situs resmi penyelenggara. Draft-nya diambil dengan `python tools/scrape_indbeasiswa.py --pages 3` lalu dikurasi manual (tidak otomatis terbit).
- Kurasi manual terjadwal (lihat `PROTOCOL.md`).

Data ada di `data.js` (`window.BEASISWA`) supaya halaman tetap jalan offline dari `file://` tanpa server. Skema tiap entri didokumentasikan di bagian atas `data.js`.

## Menjalankan

Buka `index.html` di browser. Tanpa dependensi, tanpa build step. Fitur: pencarian, filter jenjang/kategori/status, urut tenggat, detail & syarat per program, bookmark (`localStorage`), kalender tenggat, dan ekspor `.ics`.

## Uji

```bash
node --check data.js        # sintaks data
python tools/scrape_indbeasiswa.py --pages 1   # draft listing INDBeasiswa (opsional)
```

Lalu buka `index.html`: pastikan kartu tampil, pencarian/filter bekerja, kalender berpindah bulan, dan tombol Simpan menandai entri.

## Status keyakinan tanggal

| Nilai | Arti |
|---|---|
| `pasti` | Tertulis di sumber resmi penyelenggara/pengumuman kampus |
| `perlu-cek` | Hanya muncul di pemberitaan/agregator &mdash; wajib cek ulang di situs resmi |
| `perkiraan` | Jadwal resmi tahun berjalan belum terbit; jendela diambil dari siklus sebelumnya |
| `belum-diumumkan` | Penyelenggara belum mengumumkan jadwal tahun berikutnya |

## Lisensi

MIT &mdash; lihat `LICENSE`. Data beasiswa adalah fakta jadwal; ringkasan ditulis ulang, bukan menyalin isi situs sumber.
