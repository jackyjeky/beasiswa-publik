# Beasiswa Publik

Direktori pencarian beasiswa Indonesia untuk umum — 49 program dan jalur magang terkurasi lengkap dengan syarat, manfaat, tenggat, dan tautan resmi penyelenggara. Saring berdasarkan jenjang, kategori, wilayah, bahasa Inggris, dan pendanaan; simpan yang diminati; pantau tenggatnya lewat linimasa dan kalender.

**Versi live:** https://jackyjeky.github.io/beasiswa-publik/

![Tampilan beranda dan linimasa tenggat](docs/hero-desktop.png)

Situs ini agregator kurasi, bukan situs resmi penyelenggara. Setiap entri mencantumkan sumber dan tanggal pemeriksaan terakhir — selalu verifikasi syarat dan jadwal di situs resmi penyelenggara sebelum mendaftar.

## Untuk siapa

Pelajar SMP/SMA, mahasiswa, guru, dan profesional Indonesia yang mencari beasiswa dalam dan luar negeri untuk semua jenjang — dari beasiswa sekolah gratis sampai Fulbright S3.

## Fitur utama

- **Linimasa 180 hari** — titik tenggat terverifikasi (solid) dan yang perlu dicek (berongga) terpetakan dalam 180 hari ke depan; klik titik untuk lompat ke kartunya.
- **Filter lengkap dengan hitungan** — jenjang (termasuk Diploma), kategori, wilayah, bahasa Inggris, pendanaan, status & jadwal. Status default menyembunyikan program yang sudah tutup.
- **Preset cepat** — "S1 luar negeri", "Tanpa tes Inggris", "Tenggat ≤ 60 hari", "Pendanaan penuh".
- **Detail & syarat per program** dalam modal (`<dialog>` aksesibel: fokus terperangkap, Esc menutup, fokus kembali ke pemicu), bookmark tersimpan lokal, kalender tenggat, dan ekspor `.ics` dari hasil filter aktif.
- **URL bisa dibagikan** — keadaan filter dan program terbuka ikut tertulis di query string, misalnya `?jenjang=s1&wilayah=ln&program=ugrad`.
- **Offline & tanpa dependensi** — satu halaman statis + `data.js`, jalan dari `file://`, tanpa akun dan tanpa pelacak.

| | |
|---|---|
| ![Mobile 390px](docs/mobile-390.png) | ![Modal detail program](docs/modal-detail.png) |

## Sumber data

- Situs resmi penyelenggara / pengumuman kampus (sumber utama tanggal & syarat).
- [Pameran Kampus](https://kampus.codira.id/beasiswa) — 737 beasiswa di 145 PTN, dihimpun 12–13 November 2026.
- [INDBeasiswa](https://indbeasiswa.com) — media info beasiswa sejak 2015 (1.298 posting). Dipakai sebagai petunjuk program terbaru; entri dari sana bertanda `perlu-cek` sampai diverifikasi ke situs resmi. Draftnya diambil dengan `python tools/scrape_indbeasiswa.py --pages 3` lalu dikurasi manual — tidak pernah terbit otomatis.
- [SatuBeasiswa](https://satubeasiswa.kemdiktisaintek.go.id/) — portal resmi Kemdiktisaintek yang menghimpun ribuan peluang beasiswa terverifikasi (dipakai sebagai peta sumber).
- Kalender [Luarkampus](https://luarkampus.id/beasiswa) dan penelusuran Google ke situs resmi — termasuk beasiswa pemerintah luar negeri (Australia Awards, GKS Korea, Stipendium Hungaricum, Türkiye Scholarships, LPDP) dan jalur magang resmi (Maganghub Kemnaker, MAGENTA BUMN, MASADAGRI Kemendagri, Lentera PANRB).
- Kurasi manual terjadwal (lihat `PROTOCOL.md`). Watcher GitHub Actions memeriksa tautan mati, kandidat baru, dan entri basi — hasilnya masuk sebagai Issue, bukan perubahan data.

Data ada di `data.js` (`window.BEASISWA`, skema eksplisit: `jenjangKeys[]`, `wilayahKeys[]`, `danaKey`, `checked` ISO) supaya halaman tetap jalan offline. `checked` ditampilkan di kartu sebagai "Dicek sekian hari lalu".

## Status keyakinan tanggal

| Nilai | Arti |
|---|---|
| `pasti` | Tertulis di situs resmi penyelenggara / pengumuman kampus |
| `perlu-cek` | Hanya muncul di media/agregator — wajib cek ulang di situs resmi |
| `perkiraan` | Jadwal resmi tahun berjalan belum terbit; jendela diambil dari siklus sebelumnya |
| `belum-diumumkan` | Penyelenggara belum mengumumkan jadwal tahun berikutnya |

## Menjalankan

Buka `index.html` di browser mana pun. Tanpa build step dan tanpa server.

## Uji

```bash
python tools/validate_data.py   # validasi skema data.js (juga jalan di CI tiap push)
node --check data.js            # sintaks data
python tools/watch_publik.py    # digest tautan mati/kandidat baru/entri basi (exit 10 = ada temuan)
```

## Lapor koreksi atau usulan program

Ada tenggat/syarat yang salah, tautan mati, atau program yang belum masuk katalog? Pakai template Issue di repo ini: **"Lapor koreksi tenggat/syarat"** atau **"Usulan program beasiswa baru"**. Setiap laporan sebaiknya menyertakan URL situs resmi penyelenggara.

## Lisensi

MIT — lihat `LICENSE`. Fakta jadwal (tanggal, nominal, syarat) adalah informasi publik; ringkasan di situs ini ditulis ulang secara ringkas dengan atribusi sumber, bukan menyalin isi artikel sumber.
