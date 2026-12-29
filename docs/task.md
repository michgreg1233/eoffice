# Daftar Tugas Tahap 1: Demo Satu MI dengan Tiga Tanda Tangan Direksi

Semua data bersifat sintetis dan diberi tanda SIMULASI. Centang kotak hanya setelah hasilnya diperiksa. Hasil uji ditulis di samping tugas.

## A. Fondasi

- [ ] Repositori git dibuat di folder `e-office` (belum ada, menunggu keputusan Michael)
- [ ] Versi Go, React, dan PostgreSQL dipilih dan dicatat (diperiksa saat pembangunan dimulai)
- [ ] Kerangka backend Go dengan API `/api/v1`
- [ ] Kerangka frontend React responsif
- [ ] PostgreSQL lokal dan migrasi awal
- [ ] Akun uji per peran dengan tanda SIMULASI

## B. Identitas dan peran

- [ ] Login, sesi, dan batas percobaan login
- [ ] Tabel `users`, `units`, `positions`, `role_assignments`, `delegations`
- [ ] Pengaju tidak dapat menyetujui MI sendiri (uji U09)
- [ ] Akun nonaktif tidak dapat memutus (uji U09)
- [ ] Pengganti memakai identitasnya sendiri dengan dasar pelimpahan
- [ ] Akses objek ditolak bila tidak ada izin (uji U02)

## C. Nomor MI

- [ ] Tabel `document_types`, `numbering_rules`, `counters`, `number_requests`, `allocations`
- [ ] Kode SEK ditambahkan ke master divisi, seri mulai 001 Desember 2026 (riwayat seri belum dikonfirmasi)
- [ ] Penerbitan nomor dalam satu transaksi dengan baris penghitung terkunci
- [ ] Kunci idempotensi untuk klik ganda (uji U03)
- [ ] 50 permintaan bersamaan untuk satu seri menghasilkan urutan unik (uji U03)
- [ ] Pergantian bulan dan 999 ke 1000 (uji U04)
- [ ] Petugas penyetuju nomor MI: **belum diputuskan** (usulan SDM utama, Sekretariat pengganti)

## D. Memo dan versi

- [ ] Formulir MI dengan kolom Kepada, Dari, Cc, Perihal, Tanggal, Uraian, Nominal, Lampiran, PIC, Tenggat
- [ ] Templat MI 063 dua halaman dengan orientasi yang dipertahankan
- [ ] Unggah lampiran dan pratinjau PDF
- [ ] Kirim sekali: versi dan lampiran dikunci
- [ ] Pemeriksaan kotak masuk Keuangan dan tiga penanda tangan sebelum kirim

## E. Rute dan tanda tangan

- [ ] Rute MI 063: Ibu Muflichatun, lalu Pak Ari Koentjoro, lalu Pak Taofik Firi Jonatan (khusus templat ini)
- [ ] Hanya tahap pertama yang aktif saat diajukan (uji U17)
- [ ] Setuju, ACC dengan catatan, Minta revisi, dan Tolak
- [ ] ACC dengan catatan kosong gagal; catatan terisi tampil bersama tanda tangan (uji U07)
- [ ] Pejabat kedua tidak dapat memutus sebelum tahap pertama selesai (uji U05)
- [ ] Satu tolak menutup putaran dan membatalkan tugas sisa (uji U06)
- [ ] Revisi membuat versi baru tanpa mewarisi tanda tangan lama (uji U08, U19)
- [ ] Verifikasi ulang per tindakan dengan OTP atau passkey simulasi
- [ ] Penjadwalan tenggat dan pengingat satu hari kerja (uji U18): **usulan**, belum diputuskan
- [ ] Syarat sebelum pelaksanaan menahan pelaksanaan (uji U07): **usulan**, belum diputuskan

## F. PDF final dan distribusi

- [ ] PDF final dengan tiga tanda tangan, nomor, halaman keputusan, dan lampiran
- [ ] Sidik PDF disimpan dan kode verifikasi privat dibuat
- [ ] Antrean PDF dengan simulasi gagal dan ulang tanpa tanda tangan ganda (uji U20)
- [ ] Distribusi satu paket ke kotak masuk Keuangan; tembusan menerima salinan baca
- [ ] Tidak ada kiriman otomatis ke Keuangan untuk memo berdivisi tujuan lain (uji U20)

## G. Pelacakan dan notifikasi

- [ ] Pengaju melihat 0/3, 1/3, 2/3, dan 3/3 dan cukup sekali mengirim (uji U17)
- [ ] Layar Pengajuan Saya dengan status, yang ditunggu, dan waktu tunggu
- [ ] Kotak Tugas per akun, dipilah Nomor, Tanda tangan, Revisi, dan Tindak lanjut
- [ ] Pusat notifikasi per akun, dengan simulasi push
- [ ] Notifikasi hanya ke pejabat pada giliran aktif
- [ ] Kotak masuk Keuangan: Terkirim, Dibaca, Ambil tugas, Mulai proses, dan Selesai sebagai peristiwa terpisah (uji U21)
- [ ] Dua petugas berebut satu tugas menghasilkan satu PIC utama (uji U21)

## H. Aplikasi HP (mobile)

- [x] Teknologi aplikasi HP dipilih: React Native dengan Expo (keputusan Michael, 29 Desember 2026)
- [x] Kerangka aplikasi HP di folder `mobile/`: layar navigasi dan health check; bundel Android dan iOS berhasil diekspor (uji bundel, bukan uji di perangkat)
- [ ] Navigasi bawah: Beranda, Kotak Tugas, Pengajuan Saya, Notifikasi, Akun
- [ ] Uji tampilan di simulator atau emulator (simulasi)
- [ ] Uji U22 untuk aplikasi aktif, latar belakang, tertutup, tanpa izin push, luring, dan pindah akun (simulasi)
- [ ] Uji Android dan iOS pada perangkat nyata: **belum dilakukan**, dicatat terpisah. Build iOS membutuhkan Mac atau layanan build cloud.

## I. Serah terima Tahap 1

- [ ] Panduan instalasi dan cara menjalankan antrean
- [ ] Akun uji per peran beserta panduan penggunaannya
- [ ] Hasil uji otomatis yang aktual, termasuk perintah dan keluarannya
- [ ] Panduan cadangan dan pemulihan (uji U16)
- [ ] Daftar keterbatasan dan titik lanjut

## Belum diputuskan (ringkas)

1. Nama petugas penyetuju nomor MI (utama dan pengganti), dan apakah penomoran MI pindah ke SDM.
2. Riwayat seri SEK sebelum diaktifkan di produksi.
3. Perlakuan final ACC dengan catatan bersyarat, pengingat, dan tenggat.
4. Pendekatan tanda tangan final.
5. Batas nominal untuk rute umum.