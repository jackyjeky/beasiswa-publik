/* ============================================================
   DATA BEASISWA PUBLIK
   Satu entri = satu program (bukan per kampus). Aturan:
   - Jangan mengarang tanggal. deadline hanya bila tertulis di
     sumber resmi/pengumuman kampus; selain itu pakai
     from/to + confidence 'perkiraan'/'belum-diumumkan',
     atau confidence 'perlu-cek' bila hanya dari berita.
   - Selalu isi source + checked (provenance). checked WAJIB
     format ISO YYYY-MM-DD (tampil di UI sebagai "Dicek X hari lalu").
   - jenjangKeys : array dari calon|sma|diploma|s1|s2|s3|umum
   - wilayahKeys : array dari dn|ln
   - danaKey     : penuh|parsial|gratis
   - kategori    : pemerintah|swasta|kampus|exchange|afirmasi|fellowship|pelatihan
     ('exchange' hanya untuk non-gelar/pertukaran; gelar penuh
      luar negeri pakai pemerintah/kampus/swasta/fellowship)
   - english: 'none' | 'itp' | 'ibt' | 'det' | 'unknown'
     ('unknown' = sumber belum tercantum, jangan ditebak)
   - effort 1-5 atau null bila belum dinilai.
   - link = CTA utama: domain resmi penyelenggara bila diketahui;
     URL aggregator/shortlink taruh di info/note, bukan di link.
   ============================================================ */
window.BEASISWA_META = {
  "checked": "16 Desember 2026",
  "sources": [
    {
      "name": "Situs resmi penyelenggara / pengumuman kampus",
      "note": "Sumber utama tanggal & syarat"
    },
    {
      "name": "Pameran Kampus (kampus.codira.id)",
      "url": "https://kampus.codira.id/beasiswa",
      "note": "737 beasiswa di 145 PTN, dihimpun 12-13 November 2026"
    },
    {
      "name": "INDBeasiswa (indbeasiswa.com)",
      "url": "https://indbeasiswa.com",
      "note": "Media info beasiswa sejak 2015; 1.298 posting per 16 Desember 2026. Dipakai sebagai petunjuk: tanggal dari situ = perlu-cek, wajib verifikasi di situs resmi penyelenggara"
    }
  ]
};

window.BEASISWA = [
  {
    "id": "ugrad",
    "name": "Global UGRAD 2027–2028",
    "org": "AMINEF · US Department of State",
    "jenjang": "S1/D4 aktif",
    "jenjangKeys": [
      "s1",
      "diploma"
    ],
    "kategori": "exchange",
    "scope": "Luar negeri (AS)",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Penuh",
    "danaKey": "penuh",
    "deadline": "2027-01-12",
    "from": null,
    "to": null,
    "deadlineLabel": "11 Jan 2027, 23:59 EST",
    "confidence": "pasti",
    "benefit": "Fully funded 1 semester di AS: kuliah, tiket, living cost, asuransi",
    "effort": 3,
    "english": "itp",
    "desc": "Program pertukaran satu semester di Amerika Serikat untuk mahasiswa S1/D4 Indonesia.",
    "req": [
      "WNI, usia di atas 18 tahun per 1 Agustus 2027",
      "Mahasiswa S1/D4 aktif, punya sisa minimal satu semester setelah program",
      "Transkrip nilai (IPK tidak harus tinggi, tapi harus stabil)",
      "Dua esai: satu tentang diri, satu tentang rencana kontribusi",
      "Kemampuan bahasa Inggris — TOEFL ITP atau prediksi diterima",
      "Surat izin/rekomendasi dari kampus"
    ],
    "note": "Batas 23:59 EST = 12 Januari 11:59 WIB. Portal menutup otomatis, tidak ada perpanjangan.",
    "link": "https://globalugrad.smapply.us/prog/student_application/",
    "info": "https://www.aminef.or.id/grants-for-indonesians/fulbright-programs/fellowships/global-undergraduate-exchange-program/",
    "source": "AMINEF (situs resmi program)",
    "checked": "2026-12-14",
    "added": "2026-12-14"
  },
  {
    "id": "astra1st",
    "name": "Astra1st 2027",
    "org": "PT Astra International Tbk",
    "jenjang": "S1 aktif",
    "jenjangKeys": [
      "s1"
    ],
    "kategori": "swasta",
    "scope": "Nasional",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Beasiswa + pengembangan",
    "danaKey": "parsial",
    "deadline": "2027-01-30",
    "from": null,
    "to": null,
    "deadlineLabel": "30 Jan 2027",
    "confidence": "perlu-cek",
    "benefit": "Beasiswa + program pengembangan 5 bulan + proyek perbaikan nyata di perusahaan",
    "effort": 2,
    "english": "none",
    "desc": "Beasiswa Astra dengan program pengembangan dan proyek nyata di lingkungan perusahaan.",
    "req": [
      "Mahasiswa S1 aktif — sumber berbeda menyebut semester 4 & 6, ada juga yang menyebut 5 & 7",
      "IPK minimal (biasanya 3.00)",
      "Aktif organisasi",
      "Formulir online + unggah transkrip dan CV"
    ],
    "note": "Tanggal 30 Jan 2027 muncul di pemberitaan, tapi halaman resmi Astra menyebut semester 5 & 7. Pastikan syarat semester di career.astra.co.id sebelum menyiapkan berkas.",
    "link": "https://career.astra.co.id",
    "info": "https://career.astra.co.id",
    "source": "Pemberitaan + career.astra.co.id",
    "checked": "2026-12-14",
    "added": "2026-12-14"
  },
  {
    "id": "iisma",
    "name": "IISMA 2027",
    "org": "Kemendiktisaintek",
    "jenjang": "S1 semester 4/6",
    "jenjangKeys": [
      "s1"
    ],
    "kategori": "exchange",
    "scope": "Luar negeri",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Penuh",
    "danaKey": "penuh",
    "deadline": null,
    "from": "2027-01-15",
    "to": "2027-03-05",
    "deadlineLabel": "Perkiraan Jan–Mar 2027",
    "confidence": "perkiraan",
    "benefit": "Fully funded 1 semester: kuliah, tiket, living cost, asuransi",
    "effort": 4,
    "english": "det",
    "desc": "Pertukaran mahasiswa Indonesia satu semester ke kampus mitra luar negeri, dibiayai pemerintah.",
    "req": [
      "Semester 4 atau 6 saat mendaftar",
      "IPK minimal 3.00",
      "TOEFL iBT 78 / IELTS 6.0 / Duolingo 100 — ITP tidak diterima",
      "Lolos seleksi internal kampus asal lebih dulu",
      "Motivation letter, CV, transkrip, surat izin"
    ],
    "note": "Panduan resmi 2027 belum terbit. Per 7 Des 2026 domain iisma.kemdikbud.go.id tidak menjawab (NXDOMAIN); pantau juga kanal international office kampus asal.",
    "link": "https://io.ub.ac.id/iisma",
    "info": "https://iisma.kemdikbud.go.id",
    "source": "Siklus sebelumnya + kanal kampus",
    "checked": "2026-12-14",
    "added": "2026-12-14"
  },
  {
    "id": "kip-kuliah",
    "name": "KIP Kuliah",
    "org": "PPAPT · Kemdiktisaintek",
    "jenjang": "Calon mahasiswa / S1",
    "jenjangKeys": [
      "calon",
      "s1"
    ],
    "kategori": "pemerintah",
    "scope": "Nasional",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "UKT + biaya hidup",
    "danaKey": "penuh",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "2027 belum diumumkan · 2026: 3 Feb–14 Nov 2026",
    "confidence": "belum-diumumkan",
    "benefit": "Bebas biaya kuliah (UKT/SPP) sampai lulus; biaya hidup dibayar sesuai ketentuan per mahasiswa",
    "effort": null,
    "english": "none",
    "desc": "Program pemerintah untuk calon mahasiswa berpotensi akademik dari keluarga kurang mampu (terdata DTSEN/KIP). Ada di 145 kampus pada Pameran Kampus.",
    "req": [
      "Berpotensi akademik dengan keterbatasan ekonomi — verifikasi data ekonomi saat daftar ulang di kampus",
      "Detail syarat, kuota, dan besaran biaya hidup mengikuti pedoman tahun berjalan & kampus tujuan"
    ],
    "note": "Jadwal 2027 belum diumumkan (dicek 13 November 2026 oleh Pameran Kampus). Jadwal di samping adalah siklus 2026 dari laman resmi.",
    "link": "https://kip-kuliah.kemdiktisaintek.go.id",
    "info": "https://kampus.codira.id/kip-kuliah",
    "source": "Pameran Kampus · PPAPT Kemdiktisaintek",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "adik",
    "name": "ADik (Afirmasi Pendidikan Tinggi)",
    "org": "PPAPT · Kemdiktisaintek",
    "jenjang": "Calon mahasiswa",
    "jenjangKeys": [
      "calon"
    ],
    "kategori": "afirmasi",
    "scope": "Nasional (afirmasi)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "UKT + biaya hidup",
    "danaKey": "penuh",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "2027 belum diumumkan · 2026: 28 Sep–9 Okt 2026 (oleh perguruan tinggi)",
    "confidence": "belum-diumumkan",
    "benefit": "Bebas biaya kuliah; biaya pendidikan dibayarkan ke perguruan tinggi setiap semester (pedoman 2026)",
    "effort": null,
    "english": "none",
    "desc": "Beasiswa afirmasi untuk siswa asal Papua, daerah 3T, penyandang disabilitas, dan anak pekerja migran (repatriasi). Terdaftar di 59 kampus.",
    "req": [
      "Masuk kelompok afirmasi sesuai pedoman ADik tahun berjalan",
      "Pendaftaran dilakukan oleh perguruan tinggi — koordinasi dengan kampus tujuan"
    ],
    "note": "Jadwal 2027 belum diumumkan (dicek 13 November 2026). Tanggal di samping adalah pendaftaran 2026 oleh perguruan tinggi.",
    "link": "https://adik.kemdiktisaintek.go.id",
    "info": "https://kampus.codira.id/beasiswa-adik",
    "source": "Pameran Kampus · PPAPT Kemdiktisaintek",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "bi-genbi",
    "name": "Beasiswa Bank Indonesia (GenBI)",
    "org": "Bank Indonesia",
    "jenjang": "S1/D4 aktif",
    "jenjangKeys": [
      "s1",
      "diploma"
    ],
    "kategori": "pemerintah",
    "scope": "Nasional (per kampus mitra)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Rutin bulanan",
    "danaKey": "parsial",
    "deadline": null,
    "from": "2027-03-01",
    "to": "2027-04-30",
    "deadlineLabel": "Perkiraan Mar–Apr 2027 · jadwal per kampus",
    "confidence": "perkiraan",
    "benefit": "Rp1.000.000 per bulan per mahasiswa, dibayarkan tiap semester ganjil dan genap + komunitas GenBI",
    "effort": 3,
    "english": "none",
    "desc": "Bantuan pendidikan Bank Indonesia dengan seleksi di tiap kampus mitra dan pembinaan komunitas Generasi Baru Indonesia (GenBI). Ada di 49 kampus.",
    "req": [
      "Mahasiswa aktif S1/D4 (umumnya IPK minimal 3.00 di kampus mitra)",
      "Tidak sedang menerima beasiswa lain",
      "Bersedia aktif di komunitas GenBI"
    ],
    "note": "BI tidak memuat jadwal pendaftaran nasional; seleksi berjalan di tiap kampus mitra. Tanyakan jadwal pembukaan ke bagian kemahasiswaan kampusmu.",
    "link": "https://generasibaruindonesia.com/beasiswa",
    "info": "https://kampus.codira.id/beasiswa-bank-indonesia",
    "source": "BI (bi.go.id) via Pameran Kampus + siklus kampus",
    "checked": "2026-12-14",
    "added": "2026-12-14"
  },
  {
    "id": "bu",
    "name": "Beasiswa Unggulan",
    "org": "Puslapdik · Kemendikdasmen",
    "jenjang": "Calon mahasiswa s.d. S3 (per kategori)",
    "jenjangKeys": [
      "calon",
      "s1",
      "s2",
      "s3"
    ],
    "kategori": "pemerintah",
    "scope": "Nasional",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "UKT + biaya hidup + buku (per kategori)",
    "danaKey": "penuh",
    "deadline": null,
    "from": "2027-07-15",
    "to": "2027-08-31",
    "deadlineLabel": "Perkiraan Jul–Agu 2027",
    "confidence": "perkiraan",
    "benefit": "Jalur masyarakat berprestasi menanggung biaya pendidikan, biaya hidup, dan biaya buku (pedoman 2026)",
    "effort": 4,
    "english": "none",
    "desc": "Beasiswa prestasi pemerintah untuk jenjang S1/S2/S3 dalam negeri. Ada di 23 kampus pada Pameran Kampus.",
    "req": [
      "Prestasi akademik atau non-akademik yang dibuktikan sertifikat",
      "Esai dan rencana studi",
      "Berkas administratif lengkap sesuai pedoman tahun berjalan"
    ],
    "note": "Siklus 2026 (jalur Masyarakat Berprestasi) hanya dibuka 20–24 Agustus 2026, sangat pendek. Siapkan berkas sebelum Agustus bila ingin jalur ini.",
    "link": "https://beasiswaunggulan.kemendikdasmen.go.id",
    "info": "https://kampus.codira.id/beasiswa-unggulan",
    "source": "Puslapdik via Pameran Kampus + siklus sebelumnya",
    "checked": "2026-12-14",
    "added": "2026-12-14"
  },
  {
    "id": "baznas",
    "name": "Beasiswa BAZNAS",
    "org": "BAZNAS RI",
    "jenjang": "S1 s.d. S3 (per skema)",
    "jenjangKeys": [
      "s1",
      "s2",
      "s3"
    ],
    "kategori": "pemerintah",
    "scope": "Nasional",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Subsidi UKT (per skema)",
    "danaKey": "parsial",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "Pendaftaran 2026 ditutup · 2027 belum diumumkan",
    "confidence": "belum-diumumkan",
    "benefit": "Subsidi UKT paling banyak Rp7.000.000 per semester bagi mahasiswa di 8 kampus kategori khusus (2026)",
    "effort": null,
    "english": "none",
    "desc": "Beasiswa zakat BAZNAS, antara lain skema Cendekia dalam negeri. Ada di 35 kampus.",
    "req": [
      "Syarat mengikuti skema BAZNAS tahun berjalan — cek beasiswa.baznas.go.id"
    ],
    "note": "Pengumuman akhir 2026 dimulai 28 Oktober 2026, pendaftaran sudah ditutup. Jadwal 2027 belum diumumkan (dicek 13 November 2026).",
    "link": "https://beasiswa.baznas.go.id",
    "info": "https://kampus.codira.id/beasiswa-baznas",
    "source": "Pameran Kampus · BAZNAS RI",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "bsi-scholarship",
    "name": "BSI Scholarship",
    "org": "BSI Maslahat",
    "jenjang": "S1 (per skema)",
    "jenjangKeys": [
      "s1"
    ],
    "kategori": "swasta",
    "scope": "Nasional",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "UKT + uang saku (per skema)",
    "danaKey": "penuh",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "2027 belum diumumkan",
    "confidence": "belum-diumumkan",
    "benefit": "Skema Unggulan 2026: UKT ditanggung penuh semester 1–8, uang saku sampai Rp1.500.000 per bulan (per skema)",
    "effort": null,
    "english": "none",
    "desc": "Program BSI Maslahat dengan beberapa skema (mis. Talenta, Unggulan) yang dibuka pada bulan berbeda. Ada di 16 kampus.",
    "req": [
      "Syarat mengikuti skema BSI Scholarship tahun berjalan — cek bsimaslahat.or.id"
    ],
    "note": "Pengumuman kelulusan akhir Talenta 2026 dimulai 30 November 2026 dan seleksi masih berjalan saat dicek 13 November 2026. Jadwal 2027 belum diumumkan.",
    "link": "https://www.bsimaslahat.or.id/category/bsi-scholarship",
    "info": "https://kampus.codira.id/beasiswa-bsi",
    "source": "Pameran Kampus · BSI Maslahat",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "djarum",
    "name": "Djarum Beasiswa Plus",
    "org": "Djarum Foundation",
    "jenjang": "S1/D4 semester 4",
    "jenjangKeys": [
      "s1",
      "diploma"
    ],
    "kategori": "swasta",
    "scope": "Nasional (kampus mitra)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Rutin bulanan",
    "danaKey": "parsial",
    "deadline": null,
    "from": "2027-04-01",
    "to": "2027-06-30",
    "deadlineLabel": "Perkiraan Apr–Jun 2027",
    "confidence": "perkiraan",
    "benefit": "Dana pendidikan selama 1 tahun + pelatihan soft skills dan karakter",
    "effort": 3,
    "english": "none",
    "desc": "Beasiswa prestasi Djarum Foundation untuk mahasiswa S1/D4 di kampus mitra, dengan rangkaian tes tulis dan wawancara. Ada di 15 kampus.",
    "req": [
      "Mahasiswa semester 4 (S1) saat mendaftar",
      "IPK minimal 3.00",
      "Aktif berorganisasi — aspek yang paling dinilai",
      "Transkrip, CV, surat keterangan aktif"
    ],
    "note": "Pendaftaran online 2026 dibuka 8 April–10 Juni 2026 dan sudah ditutup. Nominal per bulan angkatan terbaru tidak dicantumkan di situs resmi (dicek November 2026).",
    "link": "https://www.djarumbeasiswaplus.org",
    "info": "https://kampus.codira.id/beasiswa-djarum",
    "source": "Djarum Foundation via Pameran Kampus + siklus sebelumnya",
    "checked": "2026-12-14",
    "added": "2026-12-14"
  },
  {
    "id": "kjmu",
    "name": "KJMU (Kartu Jakarta Mahasiswa Unggul)",
    "org": "Pemprov DKI Jakarta",
    "jenjang": "S1 (mahasiswa DKI)",
    "jenjangKeys": [
      "s1"
    ],
    "kategori": "pemerintah",
    "scope": "DKI Jakarta",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Biaya kuliah sesuai tagihan (maks. Rp9.000.000)",
    "danaKey": "penuh",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "2027 mengikuti pengumuman Pemprov DKI · Tahap II 2026 berjalan",
    "confidence": "belum-diumumkan",
    "benefit": "Biaya kuliah dibayar sesuai tagihan resmi kampus, paling tinggi Rp9.000.000 (Kepgub 896 Tahun 2026)",
    "effort": null,
    "english": "none",
    "desc": "Bantuan biaya kuliah Pemprov DKI untuk mahasiswa ber-KTP/KK DKI yang terdata DTKS. Ada di 11 kampus.",
    "req": [
      "Ber-KTP/KK DKI dan terdata DTKS sesuai ketentuan Pemprov DKI tahun berjalan"
    ],
    "note": "Portal KJMU sendiri pembuka tahapan; pendaftaran KJMU dibuka dalam dua tahap setiap tahun menurut laman Pemprov DKI.",
    "link": "https://kampus.codira.id/kjmu",
    "info": "https://kampus.codira.id/kjmu",
    "source": "Pameran Kampus · Pemprov DKI Jakarta",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "pertamina-sobat-bumi",
    "name": "Beasiswa Pertamina Sobat Bumi",
    "org": "Pertamina Foundation",
    "jenjang": "S1 berprestasi",
    "jenjangKeys": [
      "s1"
    ],
    "kategori": "swasta",
    "scope": "Nasional",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "SPP/UKT + biaya hidup (2026)",
    "danaKey": "parsial",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "2027 belum diumumkan · penetapan 2026 mulai 4 Nov 2026",
    "confidence": "belum-diumumkan",
    "benefit": "Bantuan biaya pendidikan (SPP/UKT) dan biaya hidup (2026)",
    "effort": null,
    "english": "none",
    "desc": "Beasiswa Pertamina Foundation untuk mahasiswa berprestasi yang peduli lingkungan. Ada di 9 kampus.",
    "req": [
      "Syarat mengikuti pengumuman Pertamina Foundation tahun berjalan"
    ],
    "note": "Nominal tidak dicantumkan di halaman resmi (dicek November 2026). Jadwal 2027 belum diumumkan.",
    "link": "https://kampus.codira.id/beasiswa-pertamina",
    "info": "https://kampus.codira.id/beasiswa-pertamina",
    "source": "Pameran Kampus · Pertamina Foundation",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "bpi",
    "name": "Beasiswa Pendidikan Indonesia (BPI)",
    "org": "Puslapdik · Kemendikdasmen",
    "jenjang": "S1 s.d. S3 (per skema)",
    "jenjangKeys": [
      "s1",
      "s2",
      "s3"
    ],
    "kategori": "pemerintah",
    "scope": "Dalam & luar negeri (per skema)",
    "wilayahKeys": [
      "dn",
      "ln"
    ],
    "dana": "Per skema",
    "danaKey": "parsial",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "2027 belum diumumkan · BPI GTK 2026: 7–17 Agt 2026",
    "confidence": "belum-diumumkan",
    "benefit": "Skema Calon Guru: dana pendaftaran dan UKT disalurkan tiap semester langsung ke kampus (pedoman 2026)",
    "effort": null,
    "english": "unknown",
    "desc": "Beasiswa pemerintah lintas jenjang dan skema, termasuk Calon Guru. Ada di 7 kampus.",
    "req": [
      "Syarat mengikuti pedoman BPI per skema tahun berjalan"
    ],
    "note": "Linimasa resmi 2026 hanya memberi tanggal pendaftaran; tahap seleksi/pengumuman disebut akan diinformasikan di laman beasiswa.",
    "link": "https://kampus.codira.id/beasiswa-bpi",
    "info": "https://kampus.codira.id/beasiswa-bpi",
    "source": "Pameran Kampus · Puslapdik",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "kse",
    "name": "Beasiswa KSE",
    "org": "Yayasan Karya Salemba Empat",
    "jenjang": "S1/D4 semester 2–6",
    "jenjangKeys": [
      "s1",
      "diploma"
    ],
    "kategori": "swasta",
    "scope": "Nasional (PTN mitra)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Rutin bulanan",
    "danaKey": "parsial",
    "deadline": null,
    "from": "2027-02-01",
    "to": "2027-03-31",
    "deadlineLabel": "Perkiraan Feb–Mar 2027",
    "confidence": "perkiraan",
    "benefit": "Tunjangan biaya hidup Rp750.000 per bulan (ketentuan TA 2025/2026) + pembinaan dan jaringan alumni",
    "effort": 3,
    "english": "none",
    "desc": "Beasiswa Yayasan Karya Salemba Empat untuk mahasiswa S1/D4 di PTN mitra, dengan pembinaan. Ada di 7 kampus pada Pameran Kampus.",
    "req": [
      "Mahasiswa aktif S1/D4, semester 2 sampai 6 (siklus reguler)",
      "Tidak sedang menerima beasiswa dari pihak lain",
      "Transkrip nilai dan surat keterangan aktif"
    ],
    "note": "Registrasi reguler TA 2025/2026 berlangsung 24 Feb–4 Apr 2025 per kelompok kampus. Kuota tambahan 12–22 Nov 2026 sudah ditutup dan terbatas jurusan/kampus tertentu.",
    "link": "https://kse.or.id/beasiswa/",
    "info": "https://kampus.codira.id/beasiswa-kse",
    "source": "KSE via Pameran Kampus + siklus sebelumnya",
    "checked": "2026-12-14",
    "added": "2026-12-14"
  },
  {
    "id": "bib",
    "name": "Beasiswa Indonesia Bangkit (BIB)",
    "org": "Kemenag · LPDP",
    "jenjang": "S1 s.d. S3 (per skema)",
    "jenjangKeys": [
      "s1",
      "s2",
      "s3"
    ],
    "kategori": "pemerintah",
    "scope": "Nasional",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Penuh (per skema)",
    "danaKey": "penuh",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "2027 belum diumumkan · pengumuman kelulusan 2026 mulai 27 Jul 2026",
    "confidence": "belum-diumumkan",
    "benefit": "Skema pendanaan penuh: seluruh komponen dana pendidikan dan dana pendukung (pedoman 2026)",
    "effort": null,
    "english": "unknown",
    "desc": "Beasiswa Kemenag/LPDP untuk lulusan madrasah/pesantren dan umum per skema. Ada di 6 kampus.",
    "req": [
      "Syarat mengikuti pedoman BIB per skema tahun berjalan"
    ],
    "note": "Tanggal tahap seleksi 2026 diambil sebelum perpanjangan pendaftaran, tahap sesudah pendaftaran mungkin sedikit bergeser.",
    "link": "https://kampus.codira.id/beasiswa-bib",
    "info": "https://kampus.codira.id/beasiswa-bib",
    "source": "Pameran Kampus · Kemenag-LPDP",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "gratispol",
    "name": "Gratispol (Kaltim)",
    "org": "Pemprov Kalimantan Timur",
    "jenjang": "D3 s.d. S3 (warga Kaltim)",
    "jenjangKeys": [
      "diploma",
      "s1",
      "s2",
      "s3"
    ],
    "kategori": "pemerintah",
    "scope": "Kalimantan Timur",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "UKT/SPP penuh sampai batas atas",
    "danaKey": "penuh",
    "deadline": null,
    "from": null,
    "to": null,
    "deadlineLabel": "2027 belum diumumkan · pengumuman tahap 6 mulai 3 Nov 2026",
    "confidence": "belum-diumumkan",
    "benefit": "UKT (PTN) atau SPP variabel dan biaya SKS (PTS) dibayar penuh sampai batas atas, per jenjang/prodi",
    "effort": null,
    "english": "none",
    "desc": "Program pendidikan gratis Pemprov Kaltim untuk warga Kaltim jenjang D3–S3. Ada di 6 kampus.",
    "req": [
      "Warga Kaltim sesuai ketentuan juknis Gratispol tahun berjalan"
    ],
    "note": "Portal resmi tidak memuat tabel jadwal pendaftaran; pendaftaran/lapor diri dibuka bertahap per kategori dan hasil diumumkan di portal.",
    "link": "https://kampus.codira.id/beasiswa-gratispol",
    "info": "https://kampus.codira.id/beasiswa-gratispol",
    "source": "Pameran Kampus · Pemprov Kaltim",
    "checked": "2026-11-13",
    "checkedNote": "via Pameran Kampus",
    "added": "2026-12-16"
  },
  {
    "id": "ppa-ub",
    "name": "Beasiswa PPA Universitas Brawijaya",
    "org": "Kemahasiswaan UB",
    "jenjang": "Mahasiswa aktif UB",
    "jenjangKeys": [
      "s1"
    ],
    "kategori": "kampus",
    "scope": "Kampus (Universitas Brawijaya)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Per semester",
    "danaKey": "parsial",
    "deadline": null,
    "from": "2027-02-01",
    "to": "2027-03-15",
    "deadlineLabel": "Perkiraan awal semester",
    "confidence": "perkiraan",
    "benefit": "Bantuan biaya pendidikan per semester",
    "effort": 1,
    "english": "none",
    "desc": "Beasiswa kampus UB dengan syarat administratif ringan, dibuka tiap semester lewat pengumuman Kemahasiswaan UB. Contoh entri khusus kampus.",
    "req": [
      "Mahasiswa aktif, tidak sedang cuti",
      "IPK sesuai ambang yang ditetapkan tiap periode",
      "Tidak sedang menerima beasiswa lain",
      "Surat keterangan aktif + transkrip + KHS"
    ],
    "note": "Dibuka tiap semester — cek situs Kemahasiswaan UB di awal semester, jangan menunggu pengumuman media sosial.",
    "link": "https://kemahasiswaan.ub.ac.id",
    "info": "https://kemahasiswaan.ub.ac.id",
    "source": "Kemahasiswaan UB (pola siklus)",
    "checked": "2026-12-14",
    "added": "2026-12-14"
  },
  {
    "id": "nrc-fellowship-2027",
    "name": "NRC Fellowship 2027 — Nutrifood Research Center",
    "org": "Nutrifood",
    "jenjang": "S1, S2",
    "jenjangKeys": [
      "s1",
      "s2"
    ],
    "kategori": "fellowship",
    "scope": "Indonesia",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Dana riset s.d. Rp50 juta/proposal",
    "danaKey": "parsial",
    "deadline": "2027-02-28",
    "from": null,
    "to": null,
    "deadlineLabel": "28 Feb 2027, 23.59",
    "confidence": "perlu-cek",
    "benefit": "Pelatihan & pendampingan riset, 1-on-1 mentoring, dana penelitian maksimum Rp50.000.000 per proposal terpilih",
    "effort": 4,
    "english": "unknown",
    "desc": "Program pelatihan dan pendanaan riset Nutrifood untuk mahasiswa S1/S2 bidang nutrisi & kesehatan, dengan 4 tema kajian yang ditentukan.",
    "req": [
      "Mahasiswa S1 atau S2 perguruan tinggi di Indonesia",
      "Tim didampingi minimal satu dosen pembimbing",
      "Pilih 1 tema kajian; siapkan CV ketua tim & dosen, esai, dan rencana desain metode (maks. 5 halaman, satu PDF)"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi tema, syarat, dan form pendaftaran di situs resmi Nutrifood sebelum mendaftar.",
    "link": "https://form.nutrifood.co.id/our-events/nutrifood-research-center-fellowship/pendaftaran/",
    "info": "https://indbeasiswa.com/nrc-fellowship/",
    "source": "INDBeasiswa · Nutrifood (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "pijak-ai-2027",
    "name": "Beasiswa Pelatihan AI Pijak 2027 (IBM SkillsBuild × Dicoding)",
    "org": "IBM SkillsBuild · Dicoding",
    "jenjang": "Umum/profesional & murid/mahasiswa vokasi",
    "jenjangKeys": [
      "umum",
      "diploma"
    ],
    "kategori": "pelatihan",
    "scope": "Indonesia (online)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Gratis + sertifikat",
    "danaKey": "gratis",
    "deadline": "2026-12-31",
    "from": null,
    "to": null,
    "deadlineLabel": "31 Des 2026",
    "confidence": "perlu-cek",
    "benefit": "Pelatihan AI online gratis kurikulum IBM SkillsBuild & Dicoding; sertifikat keahlian tiap kelas dan sertifikat kompetensi untuk jalur intensif",
    "effort": 2,
    "english": "none",
    "desc": "Program beasiswa pelatihan AI kolaborasi IBM SkillsBuild dan Dicoding untuk pelajar, mahasiswa vokasi, dan masyarakat umum. Periode pendaftaran 12 November–31 Desember 2026.",
    "req": [
      "WNI; tidak sedang aktif mengikuti program beasiswa lain di Dicoding",
      "Jalur umum/profesional: usia 18–34 tahun per Februari 2027 dan tidak sedang menempuh pendidikan formal",
      "Jalur murid/mahasiswa vokasi: murid SMK atau mahasiswa D1–D4 aktif, semua jurusan"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi jalur, kuota, dan langkah pendaftaran (termasuk akun IBM SkillsBuild) di dicoding.com/pijak.",
    "link": "https://www.dicoding.com/pijak/registration",
    "info": "https://indbeasiswa.com/beasiswa-pelatihan-ai/",
    "source": "INDBeasiswa · Dicoding (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "orangutan-ofuk-2027",
    "name": "Beasiswa Penelitian Orangutan Foundation (OF-UK) 2027",
    "org": "OF-UK Indonesia · BTN Tanjung Puting · BKSDA Kalteng",
    "jenjang": "S1, S2, S3 tingkat akhir",
    "jenjangKeys": [
      "s1",
      "s2",
      "s3"
    ],
    "kategori": "fellowship",
    "scope": "Indonesia (Kalimantan Tengah)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Dana penelitian Rp9 juta",
    "danaKey": "parsial",
    "deadline": "2027-02-25",
    "from": null,
    "to": null,
    "deadlineLabel": "25 Feb 2027",
    "confidence": "perlu-cek",
    "benefit": "Bantuan dana penelitian Rp9.000.000 (2 tahap) untuk 5 mahasiswa; opsi asisten lapangan/transportasi dan penggunaan peralatan di pos/camp mitra",
    "effort": 4,
    "english": "none",
    "desc": "Beasiswa penelitian konservasi orangutan & hutan Kalimantan Tengah untuk tugas akhir mahasiswa, pada topik prioritas yang ditentukan.",
    "req": [
      "Mahasiswa sarjana/pascasarjana tingkat akhir (skripsi/tesis/disertasi)",
      "Penelitian sesuai topik prioritas (Lamandau & Tanjung Puting)",
      "Proposal lengkap, ringkasan anggaran, CV, surat rekomendasi dosen pembimbing"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi topik prioritas & formulir di kanal resmi OF-UK Indonesia sebelum mengirim proposal. Formulir pendaftaran tertera di s.id/beasiswa-2027 (verifikasi di situs resmi OF-UK).",
    "link": "https://orangutanfoundation.or.id/",
    "info": "https://indbeasiswa.com/beasiswa-penelitian-orangutan/",
    "source": "INDBeasiswa · OF-UK Indonesia (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "afs-stem-2027",
    "name": "AFS Global STEM Academies 2027",
    "org": "AFS · didukung bp",
    "jenjang": "SMP/SMA, usia 15–17,5 tahun",
    "jenjangKeys": [
      "sma"
    ],
    "kategori": "exchange",
    "scope": "Brazil · Mesir · India (hybrid)",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Penuh",
    "danaKey": "penuh",
    "deadline": "2027-01-10",
    "from": null,
    "to": null,
    "deadlineLabel": "10 Jan 2027",
    "confidence": "perlu-cek",
    "benefit": "Beasiswa penuh: 12 minggu program online + 4 minggu tatap muka di Brazil/Mesir/India; tiket, akomodasi, asuransi, dan dukungan visa",
    "effort": 3,
    "english": "unknown",
    "desc": "Program STEM & keberlanjutan AFS untuk pelajar usia 15–17,5 tahun: pembelajaran online (Mar–Jun 2027) lalu 4 minggu offline di salah satu negara tujuan. Seluruh program dalam bahasa Inggris.",
    "req": [
      "Usia 15–17,5 tahun saat program dimulai (lahir 1 Sep 2009–1 Apr 2012)",
      "Mampu mengikuti seluruh program berbahasa Inggris, online maupun tatap muka",
      "Tertarik STEM, sustainability, dan kompetensi global; bisa bepergian ke luar negeri tanpa keluarga"
    ],
    "note": "Info dihimpun dari INDBeasiswa — pendaftaran dilakukan sendiri oleh peserta di afs.org; verifikasi jadwal & syarat terbaru di sana.",
    "link": "https://afs.org/global-stem/academies",
    "info": "https://indbeasiswa.com/beasiswa-stem-afs/",
    "source": "INDBeasiswa · AFS (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "aws-ai-academy-2026",
    "name": "Beasiswa AWS AI Academy 2026 (AWS × Dicoding)",
    "org": "Amazon Web Services · Dicoding",
    "jenjang": "Semua usia (pelajar s.d. profesional)",
    "jenjangKeys": [
      "sma",
      "diploma",
      "s1",
      "s2",
      "s3"
    ],
    "kategori": "pelatihan",
    "scope": "Indonesia (online)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Gratis + sertifikat",
    "danaKey": "gratis",
    "deadline": "2026-12-25",
    "from": null,
    "to": null,
    "deadlineLabel": "25 Des 2026 (pendaftaran)",
    "confidence": "perlu-cek",
    "benefit": "Pelatihan AI/cloud gratis level dasar–mahir di Dicoding; sertifikat kelulusan, forum & code review, bimbingan fasilitator untuk level lanjutan",
    "effort": 3,
    "english": "none",
    "desc": "Program beasiswa pelatihan AI Development AWS bersama Dicoding untuk masyarakat Indonesia tanpa batas umur. Pendaftaran 1 April–25 Desember 2026; masa belajar level dasar s.d. 31 Desember 2026.",
    "req": [
      "WNI, semua usia dan kalangan",
      "Memiliki laptop atau komputer",
      "Tidak wajib berpengalaman IT — materi tersusun mulai dasar"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi periode pendaftaran & masa belajar di aws.dicoding.com sebelum mendaftar; pendaftar otomatis mendapat level dasar/pemula.",
    "link": "https://aws.dicoding.com/register",
    "info": "https://indbeasiswa.com/beasiswa-aws/",
    "source": "INDBeasiswa · AWS/Dicoding (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "kaust-fellowship-2027",
    "name": "KAUST Fellowship — S2/S3 Arab Saudi (Fall 2027)",
    "org": "King Abdullah University of Science and Technology (KAUST)",
    "jenjang": "S2, S3",
    "jenjangKeys": [
      "s2",
      "s3"
    ],
    "kategori": "fellowship",
    "scope": "Arab Saudi",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Penuh (nilai manfaat ±USD 70–80 rb/tahun)",
    "danaKey": "penuh",
    "deadline": "2027-01-03",
    "from": null,
    "to": null,
    "deadlineLabel": "3 Jan 2027 (Fall 2027 Round 2)",
    "confidence": "perlu-cek",
    "benefit": "Biaya kuliah & lab penuh, tunjangan hidup (Master ±USD 20 rb/thn; PhD USD 25–30 rb/thn), tempat tinggal, asuransi kesehatan, dukungan relokasi",
    "effort": 4,
    "english": "det",
    "desc": "Beasiswa KAUST Fellowship untuk semua mahasiswa yang diterima di program S2/S3 sains & teknologi KAUST, Arab Saudi. Bahasa pengantar: Inggris.",
    "req": [
      "S1 relevan (untuk Master) / S2 relevan (untuk PhD) dari institusi diakui; usia minimal 18 tahun",
      "IPK kompetitif (minimum 3.0 skala 4; pelamar yang diterima umumnya ≥3.3)",
      "Bahasa Inggris: IELTS ≥7.0 / TOEFL iBT ≥79 / PTE Academic ≥71 / Cambridge C1-C2 ≥185 (tes ≤2 tahun)",
      "Ijazah & transkrip, CV, statement of purpose ±350 kata, 3 referee, paspor — semua dokumen berbahasa Inggris"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi syarat & biaya di admissions.kaust.edu.sa sebelum mendaftar. Pendaftaran gratis.",
    "link": "https://admissions.kaust.edu.sa/study",
    "info": "https://admissions.kaust.edu.sa/fees-funding",
    "source": "INDBeasiswa · KAUST Admissions (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "sma-ct-arsa-2027",
    "name": "SMA Unggulan CT ARSA Foundation Sukoharjo",
    "org": "CT ARSA Foundation",
    "jenjang": "Lulusan SMP/MTs 2027",
    "jenjangKeys": [
      "sma"
    ],
    "kategori": "swasta",
    "scope": "Indonesia (Sukoharjo, Jawa Tengah)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Penuh (sekolah gratis)",
    "danaKey": "penuh",
    "deadline": "2027-01-03",
    "from": null,
    "to": null,
    "deadlineLabel": "3 Jan 2027",
    "confidence": "perlu-cek",
    "benefit": "Beasiswa penuh di SMA Unggulan CT ARSA Foundation (berdiri 2018, motto “Memutus Mata Rantai Kemiskinan melalui Pendidikan Berkualitas”)",
    "effort": 2,
    "english": "none",
    "desc": "Penerimaan murid baru SMA Unggulan CT ARSA Foundation Sukoharjo dengan beasiswa penuh untuk lulusan SMP/MTs tahun 2027.",
    "req": [
      "Siswa yang akan lulus SMP/MTs pada 2027",
      "Berkas dan tahapan seleksi mengikuti pengumuman SPMB sekolah"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi jadwal, syarat berkas, dan jalur beasiswa penuh di portal SPMB sekolah.",
    "link": "https://spmb.smauctarsaskh.sch.id/",
    "info": "https://indbeasiswa.com/beasiswa-sma-unggulan/",
    "source": "INDBeasiswa · SMA Unggulan CT ARSA (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "sekolah-cendekia-baznas-2027",
    "name": "SMP Sekolah Cendekia BAZNAS 2027/2028",
    "org": "BAZNAS",
    "jenjang": "Lulusan SD/sederajat",
    "jenjangKeys": [
      "sma"
    ],
    "kategori": "afirmasi",
    "scope": "Indonesia (Bogor, berasrama)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Penuh, bebas biaya",
    "danaKey": "penuh",
    "deadline": "2027-01-05",
    "from": null,
    "to": null,
    "deadlineLabel": "5 Jan 2027",
    "confidence": "perlu-cek",
    "benefit": "Pendidikan SMP gratis berasrama untuk anak dhuafa berprestasi, berlanjut hingga SMA (komitmen 6 tahun): pendidikan formal, pembinaan karakter, kewirausahaan & life skill",
    "effort": 3,
    "english": "none",
    "desc": "Penerimaan peserta didik baru tingkat SMP Sekolah Cendekia BAZNAS (SCB) tahun pelajaran 2027/2028, sekolah unggulan bebas biaya berasrama kelolaan BAZNAS di Cibungbulang, Bogor.",
    "req": [
      "Beragama Islam, dari keluarga kurang mampu, lulus SD/sederajat; usia maks. 13 tahun per 30 Juni 2027",
      "Rata-rata rapor kelas IV–V minimal 75 (Bahasa Indonesia, IPA, Matematika)",
      "Sehat, bersedia berasrama & menuntaskan 6 tahun pendidikan; tidak ada keluarga yang sedang/pernah menerima beasiswa SCB",
      "Berkas: DTKS/P3KE, KK, akta, SKTM, rapor, foto 4×6 (unggah via simak.cendekiaedu.id)"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi syarat & timeline (pengumuman akhir 3 Mei 2027) di portal resmi sekolah. Pendaftaran gratis.",
    "link": "https://simak.cendekiaedu.id/",
    "info": "https://indbeasiswa.com/sekolah-cendekia-baznas/",
    "source": "INDBeasiswa · Sekolah Cendekia BAZNAS (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "hansen-leadership-2027",
    "name": "Hansen Leadership Institute 2027 (AS)",
    "org": "Fred J. Hansen Foundation",
    "jenjang": "Mahasiswa S1, S2, S3",
    "jenjangKeys": [
      "s1",
      "s2",
      "s3"
    ],
    "kategori": "pelatihan",
    "scope": "Amerika Serikat",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Pelatihan kepemimpinan (cek cakupan resmi)",
    "danaKey": "parsial",
    "deadline": "2027-01-15",
    "from": null,
    "to": null,
    "deadlineLabel": "15 Jan 2027",
    "confidence": "perlu-cek",
    "benefit": "Pelatihan kepemimpinan intensif ±3 minggu di AS: prinsip & psikologi kepemimpinan, public speaking, resolusi konflik dan mediasi, plus jejaring alumni global",
    "effort": 3,
    "english": "unknown",
    "desc": "Program Hansen Leadership Institute 2027: pelatihan kepemimpinan tatap muka untuk mahasiswa S1/S2/S3, dengan fokus yang diperluas ke isu gender dalam kepemimpinan.",
    "req": [
      "Mahasiswa aktif S1/S2/S3 (syarat rinci mengikuti platform aplikasi resmi)",
      "Berkas & cakupan biaya mengikuti pengumuman resmi Hansen Leadership Institute"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi cakupan beasiswa (akomodasi, transportasi, dll.) dan daftar dokumen di awardsplatform resmi sebelum mendaftar.",
    "link": "https://hansenleadershipinstitute.awardsplatform.com/",
    "info": "https://indbeasiswa.com/beasiswa-hansen-leadership/",
    "source": "INDBeasiswa · Hansen Leadership Institute (platform resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "doha-institute-s2-2027",
    "name": "Beasiswa S2 Doha Institute — Qatar",
    "org": "Doha Institute for Graduate Studies",
    "jenjang": "S2",
    "jenjangKeys": [
      "s2"
    ],
    "kategori": "kampus",
    "scope": "Qatar",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Per skema Tamim (cek resmi)",
    "danaKey": "parsial",
    "deadline": "2027-01-15",
    "from": null,
    "to": null,
    "deadlineLabel": "15 Jan 2027",
    "confidence": "perlu-cek",
    "benefit": "Studi S2 di Doha Institute for Graduate Studies (sejak 2015): School of Social Sciences and Humanities serta School of Economics, Administration and Public Policy",
    "effort": 3,
    "english": "unknown",
    "desc": "Beasiswa S2 Qatar program Doha Institute untuk lulusan S1. Bahasa utama pengantar perkuliahan adalah Bahasa Arab; mahasiswa juga diwajibkan berkemampuan Bahasa Inggris yang baik.",
    "req": [
      "Lulusan S1 (syarat program rinci mengikuti pengumuman resmi)",
      "Kemampuan Bahasa Inggris yang baik; kesiapan belajar dengan pengantar utama Bahasa Arab"
    ],
    "note": "Info dihimpun dari INDBeasiswa — tautan pendaftaran resmi tercantum di halaman sumber; verifikasi skema (termasuk Tamim Scholarship), cakupan, dan tenggat di situs resmi Doha Institute sebelum mendaftar.",
    "link": "https://indbeasiswa.com/beasiswa-s2-qatar-doha-institute/",
    "info": "https://indbeasiswa.com/beasiswa-s2-qatar-doha-institute/",
    "source": "INDBeasiswa (media info) — verifikasi di Doha Institute",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "arryman-scholarship-2027",
    "name": "Arryman Scholarship 2027 (ISRSF × SOAS London)",
    "org": "Indonesian Scholarship and Research Support Foundation (ISRSF)",
    "jenjang": "S2/S3 menuju doktor",
    "jenjangKeys": [
      "s2",
      "s3"
    ],
    "kategori": "fellowship",
    "scope": "Inggris (London)",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Biaya kuliah penuh (per skema)",
    "danaKey": "penuh",
    "deadline": "2027-01-31",
    "from": null,
    "to": null,
    "deadlineLabel": "31 Jan 2027",
    "confidence": "perlu-cek",
    "benefit": "Dukungan studi di SOAS University of London menuju gelar doktor bidang ekonomi, kebijakan ekonomi, ekonomi pembangunan, atau studi pembangunan internasional",
    "effort": 4,
    "english": "unknown",
    "desc": "Arryman Scholarship dari ISRSF (yayasan nirlaba, sejak 2012) untuk calon ekonom muda Indonesia yang ingin menekuni penelitian ekonomi di SOAS University of London.",
    "req": [
      "Kandidat bidang ekonomi/kebijakan ekonomi/pembangunan (syarat akademik rinci di halaman resmi ISRSF)",
      "Dokumen & data formulir mengikuti petunjuk aplikasi resmi"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi cakupan penuh, timeline, dan berkas softcopy di isrsf.org sebelum mendaftar.",
    "link": "https://isrsf.org/arryman-scholarship-page",
    "info": "https://indbeasiswa.com/arryman-scholarship/",
    "source": "INDBeasiswa · ISRSF (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "jis-bti-2027",
    "name": "Beasiswa JIS Bhinneka Tunggal Ika 2027",
    "org": "Jakarta Intercultural School (JIS)",
    "jenjang": "Pelajar SMP/SMA",
    "jenjangKeys": [
      "sma"
    ],
    "kategori": "swasta",
    "scope": "Indonesia (Jakarta)",
    "wilayahKeys": [
      "dn"
    ],
    "dana": "Beasiswa sekolah (kurikulum IB)",
    "danaKey": "parsial",
    "deadline": "2027-02-01",
    "from": null,
    "to": null,
    "deadlineLabel": "1 Feb 2027",
    "confidence": "perlu-cek",
    "benefit": "Beasiswa sekolah di Jakarta Intercultural School — sekolah internasional berkurikulum International Baccalaureate (IB) di Jakarta",
    "effort": 3,
    "english": "unknown",
    "desc": "Program beasiswa JIS Bhinneka Tunggal Ika tahun 2027 untuk pelajar Indonesia yang ingin sekolah dengan kurikulum IB di JIS.",
    "req": [
      "Kriteria seleksi, jadwal, dan berkas mengikuti pengumuman resmi JIS",
      "Kemampuan mengikuti pembelajaran internasional berbahasa Inggris (cek syarat resmi)"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi cakupan (penuh/parsial per jenjang), kriteria, dan tenggat di halaman scholarships resmi JIS.",
    "link": "https://www.jisedu.or.id/community/scholarships",
    "info": "https://indbeasiswa.com/beasiswa-jis/",
    "source": "INDBeasiswa · JIS (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "fulbright-s2-s3-2027",
    "name": "Fulbright Foreign Student Program S2/S3 (AS)",
    "org": "Pemerintah Amerika Serikat",
    "jenjang": "S2, S3",
    "jenjangKeys": [
      "s2",
      "s3"
    ],
    "kategori": "pemerintah",
    "scope": "Amerika Serikat",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Penuh (grant s.d. USD 52.000/tahun)",
    "danaKey": "penuh",
    "deadline": "2027-02-15",
    "from": null,
    "to": null,
    "deadlineLabel": "15 Feb 2027",
    "confidence": "perlu-cek",
    "benefit": "Grant hingga USD 52.000/tahun: biaya kuliah, tunjangan hidup & akomodasi, asuransi kesehatan, tiket domestik & internasional, biaya visa J-1 (± J-2 untuk tanggungan), tunjangan kedatangan dan kepulangan",
    "effort": 5,
    "english": "det",
    "desc": "Beasiswa Fulbright rutin tahunan Pemerintah AS untuk warga Indonesia melanjutkan S2 (Master) dan S3 (PhD) di Amerika Serikat.",
    "req": [
      "Syarat umum S2 dan syarat khusus S2/PhD mengikuti pedoman resmi Fulbright/AMINEF tahun berjalan",
      "Skor bahasa Inggris sesuai ketentuan resmi; seluruh berkas disubmit dalam Bahasa Inggris"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi komponen grant, persyaratan khusus per jenjang, dan portal aplikasi di situs resmi Fulbright/AMINEF sebelum mendaftar.",
    "link": "https://fulbright.irex.org/",
    "info": "https://indbeasiswa.com/beasiswa-fulbright/",
    "source": "INDBeasiswa · Fulbright/AMINEF (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "fulbright-dai-2027",
    "name": "Fulbright DAI — Beasiswa Guru ke AS",
    "org": "Pemerintah USA · AMINEF",
    "jenjang": "Guru SD/SMP/SMA",
    "jenjangKeys": [
      "umum"
    ],
    "kategori": "exchange",
    "scope": "Amerika Serikat",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Penuh, 1 semester (non-gelar)",
    "danaKey": "penuh",
    "deadline": "2027-03-01",
    "from": null,
    "to": null,
    "deadlineLabel": "1 Mar 2027",
    "confidence": "perlu-cek",
    "benefit": "Full scholarship program pengembangan guru ±Agustus–Desember 2028 di universitas AS: dukungan visa J-1, tiket PP, biaya program, tempat tinggal & makanan, asuransi, tunjangan harian dan profesional (35 peserta)",
    "effort": 4,
    "english": "itp",
    "desc": "Fulbright Distinguished Awards in Teaching Program for International Teachers: pengembangan profesionalisme non-gelar satu semester di AS untuk guru dan tenaga kependidikan SD/SMP/SMA/sederajat Indonesia.",
    "req": [
      "Guru penuh waktu SD/SMP/SMA (≥50% waktu untuk interaksi langsung dengan siswa di sekolah lokal non-ekspatriat)",
      "Pengalaman mengajar penuh waktu ≥3 tahun (≥5 tahun diprioritaskan); WNI berdomisili di Indonesia; lulusan S1",
      "Skor bahasa Inggris minimum: TOEFL ITP/Prediction 523, iBT 70, IELTS 6.0, atau Duolingo 115",
      "Komitmen mengajar di pendidikan dasar/menengah ≥5 tahun setelah program"
    ],
    "note": "Info dihimpun dari INDBeasiswa — pengecualian pelamar rinci (termasuk pejabat/administrator bukan guru) ada di halaman sumber; verifikasi & pilih satu jalur (online via IREX atau hardcopy ke AMINEF) di aminef.or.id.",
    "link": "https://fulbright.irex.org/",
    "info": "https://www.aminef.or.id/grants-for-indonesians/fulbright-programs/fellowships/fulbright-dai/",
    "source": "INDBeasiswa · AMINEF (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "iasp-austria-s3-2027",
    "name": "Indonesia-Austria Scholarship Programme (IASP) — S3 Austria",
    "org": "Kemdiktisaintek · Pemerintah Austria",
    "jenjang": "Dosen tetap PT Kemdiktisaintek",
    "jenjangKeys": [
      "s3"
    ],
    "kategori": "pemerintah",
    "scope": "Austria",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Bebas biaya kuliah + tunjangan hidup (€)",
    "danaKey": "penuh",
    "deadline": "2027-03-01",
    "from": null,
    "to": null,
    "deadlineLabel": "1 Mar 2027",
    "confidence": "perlu-cek",
    "benefit": "Studi doktor 36 bulan di perguruan tinggi Austria (9 bulan pertama tahap persiapan, dapat diperpanjang maks. 2 semester): bebas biaya kuliah + tunjangan hidup; kuota hingga 15 beasiswa/tahun akademik",
    "effort": 4,
    "english": "unknown",
    "desc": "Beasiswa pendidikan jenjang doktor (S3) di Austria bagi dosen tetap pada perguruan tinggi di bawah pembinaan Kemdiktisaintek, bidang sains alam, teknik, kedokteran/kesehatan, pertanian, sosial, humaniora, dan seni.",
    "req": [
      "Dosen tetap perguruan tinggi di bawah pembinaan Kemdiktisaintek (syarat rinci di lampiran surat resmi)",
      "Pendaftaran melalui kualifikasidikti.kemdiktisaintek.go.id, menu Indonesia-Austria Scholarship Programme (IASP)"
    ],
    "note": "Info dihimpun dari INDBeasiswa — verifikasi besaran tunjangan, daftar PT tujuan, dan lampiran syarat di laman Kualifikasi Dikti sebelum mendaftar.",
    "link": "https://kualifikasidikti.kemdiktisaintek.go.id",
    "info": "https://indbeasiswa.com/beasiswa-s3-austria/",
    "source": "INDBeasiswa · Kemdiktisaintek (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  },
  {
    "id": "taiwan-icdf-2027",
    "name": "TaiwanICDF Scholarship 2027 — S2/S3 Taiwan",
    "org": "TaiwanICDF (International Cooperation and Development Fund)",
    "jenjang": "S2, S3",
    "jenjangKeys": [
      "s2",
      "s3"
    ],
    "kategori": "pemerintah",
    "scope": "Taiwan",
    "wilayahKeys": [
      "ln"
    ],
    "dana": "Penuh",
    "danaKey": "penuh",
    "deadline": "2027-03-15",
    "from": null,
    "to": null,
    "deadlineLabel": "15 Mar 2027",
    "confidence": "perlu-cek",
    "benefit": "Biaya kuliah & kredit semester, tunjangan NT$18.000/bulan (Master) atau NT$20.000/bulan (PhD), tiket ekonomi PP Indonesia–Taiwan, asrama mahasiswa, asuransi kesehatan & kecelakaan, biaya buku",
    "effort": 4,
    "english": "unknown",
    "desc": "Beasiswa penuh TaiwanICDF untuk mahasiswa internasional (termasuk Indonesia) kuliah Master (S2) dan PhD (S3) di perguruan tinggi Taiwan.",
    "req": [
      "Warga negara dari negara yang dapat mengikuti TaiwanICDF Scholarship (termasuk Indonesia); bukan warga Republic of China (Taiwan)",
      "Memenuhi persyaratan universitas tujuan di Taiwan yang dipilih"
    ],
    "note": "Info dihimpun dari INDBeasiswa — pendaftaran online di web.icdf.org.tw, lalu formulir cetak + berkas dikirim ke Kantor TETO Jakarta; verifikasi program studi & guidebook resmi sebelum mendaftar.",
    "link": "https://web.icdf.org.tw/ICDF_TSP/WelcomeStart.aspx",
    "info": "https://indbeasiswa.com/beasiswa-taiwan-icdf/",
    "source": "INDBeasiswa · TaiwanICDF (situs resmi)",
    "checked": "2026-12-16",
    "added": "2026-12-16"
  }
];
