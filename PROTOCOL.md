# Protokol kurasi data

Situs ini direktori publik untuk semua jenjang/peminat. Kurasi mingguan:

## Aturan

1. **Jangan mengarang tanggal.** `deadline` hanya bila tertulis di sumber resmi penyelenggara/pengumuman kampus. Dari media/agregator (termasuk INDBeasiswa & Pameran Kampus) tandai `confidence: 'perlu-cek'` dan sebutkan sumbernya di `source`/`note`.
2. **Satu program satu entri** (bukan per kampus). Perbarui entri lama bila program yang sama muncul lagi; jangan duplikat.
3. **Jangan hapus entri yang tutup.** Ubah `note`/`deadlineLabel`, pertahankan riwayatnya.
4. **Tulis ringkasan sendiri.** Judul, penyelenggara, dan tanggal adalah fakta; deskripsi/syarat ditulis ulang ringkas, bukan menyalin isi artikel sumber. Baris terakhir selalu tautan resmi + info.
5. **Selalu isi provenance:** `source` + `checked` per entri, dan `META.checked` di `data.js` bila pemeriksaan menyeluruh baru selesai.

## Sumber yang dipantau

- Situs resmi penyelenggara (utama).
- INDBeasiswa — https://indbeasiswa.com (daftar terbaru: `/page/N/`; REST API publiknya 401). Ambil draft dengan `python tools/scrape_indbeasiswa.py --pages 3`, lalu kurasi manual: hanya yang deadline-nya masih di depan, verifikasi link resmi di halaman detailnya.
- Pameran Kampus — https://kampus.codira.id/beasiswa (program lintas kampus: jadwal per program).

## Fase mingguan

1. Baca draft INDBeasiswa + halaman program Pameran Kampus.
2. Fase 1: verifikasi entri lama yang tenggatnya ≤ 60 hari (tanggal & link resmi).
3. Fase 2: kurasi kandidat baru (maks. 2–3 entri/minggu yang benar-benar masih dibuka), isi `added` = hari ini agar muncul label "baru".
4. Ganti `META.checked`, jalankan validasi (lihat README → Uji), commit & push. Pages terbit otomatis.
