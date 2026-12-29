# Aturan untuk Agen AI

Berkas ini berlaku untuk agen AI yang mengerjakan kode E-Office KOPJAS CBD. Baca juga `security.md`, `design.md`, dan `task.md` sebelum mengubah kode.

## 1. Ruang lingkup

- Membangun E-Office KOPJAS CBD untuk web responsif dan nantinya aplikasi HP.
- Tahap 1 mencakup: identitas dan peran, penomoran MI, alur MI tiga Direksi sampai diterima divisi tujuan, pelacakan pengaju, pusat notifikasi, dan simulasi push.
- Tahap 2 (surat masuk, surat keluar, PKS, arsip, monitoring) dan Tahap 3 (impor, rekonsiliasi, peralihan) tidak dikerjakan sebelum Tahap 1 lolos uji.
- Stack yang disetujui: backend Go, frontend React untuk web, PostgreSQL, dan aplikasi HP di folder `mobile/`. Teknologi aplikasi HP adalah React Native dengan Expo, dipilih Michael pada 29 Desember 2026. Jangan memakai Laravel atau mengganti stack tanpa keputusan baru dari Michael.
- Jangan membuat mikroservis.
- Jangan membuat aplikasi HP sebagai halaman web yang dibungkus. Aplikasi HP dibuat sebagai aplikasi mobile di folder `mobile/` dengan teknologi yang sudah diputuskan.

## 2. Konvensi

- Teks antarmuka dan dokumen memakai Bahasa Indonesia. Nama identifier kode boleh memakai nama tabel dan kolom sesuai spesifikasi (misalnya `documents`, `versions`).
- Zona waktu Asia/Jakarta. Format tanggal Indonesia.
- Nilai rupiah disimpan sebagai bilangan bulat, bukan pecahan biner.
- Aturan proses berada di lapisan domain, terpisah dari handler HTTP dan tampilan.
- API berversi dengan awalan `/api/v1`.
- Setiap akses objek, termasuk pratinjau, berkas, ekspor, dan tautan, diperiksa izinnya di server. Jika izin tidak jelas, tolak.
- Nomor hanya diterbitkan di satu transaksi dengan baris penghitung terkunci. Dilarang memakai `COUNT+1` atau `MAX+1`.
- Setiap keputusan, perubahan tahap, dan pergantian tugas dicatat dalam satu transaksi bersama jejak audit.

## 3. Yang boleh dilakukan

- Membuat dan mengubah kode, migrasi, dan pengujian di dalam folder `e-office`.
- Membuat data sintetis dan akun uji. Semua data uji diberi tanda SIMULASI.
- Menjalankan PostgreSQL dan layanan lokal untuk pengembangan.
- Membuat pustaka simulasi untuk push, PDF, dan antrean, yang dapat diganti nanti.

## 4. Yang tidak boleh dilakukan

- Menghubungkan layanan produksi.
- Mengirim email, WhatsApp, atau push sungguhan.
- Menerbitkan nomor resmi, termasuk nomor 063. Nomor 063 hanya dipakai sebagai acuan bentuk, bukan pengajuan baru.
- Menyalin nomor rekening, nominal pembayaran, data nasabah, atau citra tanda tangan asli ke data uji.
- Mengunggah arsip, data nasabah, citra tanda tangan, atau rahasia ke layanan eksternal.
- Membuat endpoint yang mengubah status secara bebas.
- Memberi hak persetujuan berdasarkan singkatan divisi.
- Menganggap uji lolos tanpa menjalankannya.
- Mengaku sistem siap produksi.
- Mengubah atau menghapus berkas di luar folder `e-office`.
- Menghapus berkas atau data apa pun tanpa persetujuan.
- Menyimpan rahasia, kata sandi, atau OTP di kode atau log.

## 5. Nilai yang belum final

Agen wajib menandai nilai berikut sebagai "belum diputuskan" atau "usulan" dan mengatur nilainya lewat konfigurasi, bukan kode keras:

- Petugas penyetuju nomor MI: usulan SDM sebagai utama dan Sekretariat sebagai pengganti. Nama petugas belum diputuskan. Apakah penomoran MI pindah dari Sekretariat ke SDM belum diputuskan.
- Riwayat seri SEK: kode SEK disetujui Michael dengan seri baru mulai 001 pada Desember 2026, tetapi riwayat seri belum dikonfirmasi. Seri SEK tidak diaktifkan di produksi sebelum dikonfirmasi.
- Perlakuan ACC dengan catatan bersyarat: usulan.
- Pengingat dan tenggat: usulan satu hari kerja per tahap, pengingat dua jam kerja sebelum tenggat, lalu paling banyak satu kali per hari kerja.
- Pendekatan tanda tangan: usulan persetujuan internal dengan OTP sekali pakai atau passkey per tindakan.
- Batas nominal rute umum: belum ditetapkan CBD. Jangan menebak.

Rute tiga Direksi (Ibu Muflichatun, lalu Pak Ari Koentjoro, lalu Pak Taofik Firi Jonatan) sudah disetujui Michael, tetapi hanya berlaku untuk templat MI 063, bukan aturan umum.

## 6. Cara melapor

Setiap selesai satu tugas, laporkan:

- berkas yang dibuat atau diubah, dengan path lengkap;
- apa yang dikerjakan dan apa yang belum;
- hasil uji: perintah yang dijalankan dan keluarannya. Jika tidak dijalankan, tulis tidak dijalankan;
- asumsi baru yang diambil;
- keputusan yang dibutuhkan, ditulis sebagai pertanyaan tertutup.

Jangan memilih sendiri keputusan yang mengubah tujuan, peran, penomoran, atau rute. Tandai setiap pekerjaan yang hanya simulasi.

## 7. Bahasa

Laporan kepada Michael memakai Bahasa Indonesia.
