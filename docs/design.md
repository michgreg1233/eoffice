# Desain Sistem

Berkas ini menjelaskan desain Tahap 1. Angka dan nama pejabat yang tercantum adalah data uji atau contoh dari MI 063, bukan akun produksi.

## 1. Arsitektur

- **Backend Go** dengan API berversi `/api/v1`. Otorisasi, transaksi, dan penomoran dijalankan di server.
- **PostgreSQL** untuk data. Penomoran memakai transaksi dengan baris penghitung terkunci.
- **Antrean kerja** untuk pembuatan PDF dan pengiriman notifikasi. Antrean dapat memakai tabel PostgreSQL agar tidak menambah layanan.
- **Penyimpanan berkas privat** dengan ID acak. Saat pengembangan memakai disk privat, dan kelak dapat diganti dengan penyimpanan kompatibel S3.
- **Frontend React** untuk web responsif (desktop dan tablet). Pengalaman utama di HP berada di aplikasi mobile, bukan di web. Frontend web memakai API yang sama dengan aplikasi HP.
- **Notifikasi** lewat layanan yang dapat diganti. Demo memakai simulasi push.
- **Aturan proses** berada di lapisan domain, terpisah dari handler HTTP dan tampilan.
- **Aplikasi HP Android dan iOS** adalah target utama pengalaman ponsel, dibuat di folder terpisah `mobile/`. Teknologinya **React Native dengan Expo** (dipilih Michael, 29 Desember 2026), dengan kode di `mobile/` (Expo SDK 52, React Native 0.76). Satu basis kode untuk Android dan iOS, memakai API yang sama dengan web. Build iOS membutuhkan Mac atau layanan build cloud. Editor yang disarankan: VS Code.
- **Belum dipilih**: pustaka PDF, mekanisme autentikasi, dan teknologi antrean lanjutan. Dipilih saat pembangunan dimulai, lalu versinya dicatat.

## 2. Skema data (Tahap 1)

Kelompok tabel sesuai spesifikasi:

- **Organisasi dan akses**: `users`, `units`, `positions`, `role_assignments`, `delegations`. Satu orang dapat memiliki banyak peran, masing-masing dengan unit, klasifikasi, dan masa berlaku.
- **Nomor**: `document_types`, `numbering_rules`, `counters`, `number_requests`, `allocations`. Batas unik pada (organisasi, seri, tahun, urut).
- **Dokumen**: `documents`, `versions`, `files`, `document_links`. Satu dokumen memiliki banyak versi dan paling banyak satu nomor aktif. Setiap berkas, termasuk hasil cetak PDF, menunjuk versi dan sidik berkas yang tepat.
- **Rute dan tugas**: `approval_routes`, `stages`, `tasks`, `decisions`, `signature_profiles`, `notes`. Satu versi terkunci memiliki tahap berurutan. Setiap tahap memiliki satu atau beberapa tugas. Satu tugas paling banyak memiliki satu keputusan efektif. Satu keputusan dapat memiliki beberapa bukti pemenuhan.
- **Distribusi**: `deliveries`, `division_inbox`, `document_read_receipts`. Terkirim, dibaca, diambil, diproses, dan selesai adalah peristiwa yang berbeda.
- **Notifikasi dan jejak**: `notifications`, `notification_attempts`, `user_devices`, `outbox_events`, `audit_events`. Log tidak dapat diedit lewat aplikasi.
- **Impor simulasi (Tahap 3)**: `import_batches`, `source_rows`, `legacy_numbers`.
- **Pemisahan data**: data yang boleh diubah (misalnya draf permintaan) dipisah dari versi dan keputusan yang sudah dikunci. Versi terkunci dan keputusan tidak pernah diubah.

## 3. Alur status MI 063

Status permintaan nomor: Draf, Diajukan, Perlu revisi, Ditolak, Dibatalkan, Terbit.

Status naskah bernomor: Siap ditinjau, Menunggu tanda tangan, Perlu revisi, Ditolak, Menunggu finalisasi, Final.

Status tugas: Menunggu giliran, Aktif, Diputus, Dibatalkan.

Alur utama (templat 063):

1. Pengaju (Iskandar Muda, Sekretariat) memeriksa naskah, tujuan, dan lampiran, lalu mengirim **sekali**. Naskah dan lampiran dibekukan sebagai versi terkunci. Tiga tahap dibuat, tetapi **hanya tahap pertama yang aktif**. Pengaju melihat "0 dari 3 ditandatangani. Menunggu Ibu Muflichatun".
2. Ibu Muflichatun (Direktur Bisnis) menyetujui atau ACC dengan catatan. Tanda tangannya muncul di kolom kiri. Tahap kedua aktif. Pengaju melihat "1 dari 3".
3. Pak Ari Koentjoro (Direktur Operasional) memeriksa naskah, lampiran, dan catatan sebelumnya, lalu menyetujui. Tanda tangannya muncul di kolom tengah. Tahap ketiga aktif. Pengaju melihat "2 dari 3".
4. Pak Taofik Firi Jonatan (Direktur Utama) menyetujui. Tanda tangannya muncul di kolom kanan. Pengaju melihat "3 dari 3. Menyiapkan PDF final".
5. Sistem merender PDF final dari naskah beku dan keputusan yang tervalidasi, menyimpan sidik PDF, dan membuat kode verifikasi privat.
6. Sistem mengirim satu paket ke kotak masuk Keuangan. Status "Terkirim ke Keuangan" muncul hanya setelah paket tercatat di kotak masuk. Tembusan menerima salinan baca. Pengaju tidak perlu menekan kirim lagi.
7. Petugas Keuangan membuka naskah: status "Dibaca Keuangan". Petugas mengambil tugas (PIC), lalu "Mulai proses" dan "Selesaikan" dengan bukti bila diwajibkan.

Aturan pengecualian:

- **Setuju dengan catatan (ACC)**: catatan wajib diisi. Giliran tetap berlanjut. Jika catatan menjadi syarat pelaksanaan, paket tetap masuk ke Keuangan dengan label "Menunggu pemenuhan syarat". Tombol "Mulai proses" dan "Selesaikan" terkunci sampai bukti diverifikasi pemberi catatan.
- **Minta revisi**: alasan wajib. Tugas pada putaran lama dicabut. Pengaju membuat versi baru, dan keputusan versi lama tidak berlaku. Giliran dimulai ulang dari Ibu Muflichatun dengan "0 dari 3". Nomor tetap sama selama jenis, divisi, dan bulan cetak tidak berubah.
- **Tolak**: alasan wajib. Putaran ditutup, tugas tersisa dibatalkan, PDF final tidak diterbitkan, dan pengajuan ulang harus berupa permintaan baru yang tertaut. Nomor yang sudah terbit ditandai tidak terpakai dan tetap tercatat.
- **Perubahan nominal, naskah, atau lampiran** selalu lewat Minta revisi.
- **Kegagalan PDF atau distribusi**: status "Finalisasi tertunda" atau "Pengiriman tertunda" sesuai titik kegagalan. Hanya operasi yang gagal diulang. Tanda tangan yang sah tetap tercatat, dan tidak ada memo, notifikasi, atau tugas ganda.
- **Pejabat tidak lagi berwenang**: tahap ditahan, dan pengelola rute diberi tahu.
- **Tiga tanda tangan** hanya berarti isi disetujui. Aplikasi tidak melakukan transfer dana dan tidak membuktikan pembayaran.

## 4. Tampilan utama

Acuan visual: Konsep_EOffice_CBD.pdf (v1.1, 28 Desember 2026).

Warna: biru dongker sebagai warna utama, abu-abu untuk latar dan teks sekunder, aksen hijau kebiruan untuk status aktif. Tampilkan label teks untuk setiap status, bukan warna saja. Format tanggal Indonesia, zona Asia/Jakarta.

**Layar ponsel (aplikasi mobile, demo pertama):**

- Navigasi bawah: Beranda, Kotak Tugas, Pengajuan Saya, Notifikasi, Akun.
- **Pengajuan Saya (akun pengaju)**: judul memo dan nomor; kartu status "1 dari 3 tanda tangan" dengan siapa yang ditunggu; daftar berurutan (nama, jabatan, keputusan, waktu WIB, catatan); langkah Divisi Keuangan ("Belum dikirim" atau "Terkirim"); tombol "Lihat riwayat pengajuan" yang memisahkan versi lama.
- **Tanda tangan saya (akun Direksi)**: kartu "Giliran Anda, tahap 2 dari 3"; daftar dokumen versi aktif yang dapat dibuka (Naskah MI, Lampiran rincian); tombol keputusan Setuju dan tanda tangan, ACC dengan catatan, Minta revisi, Tolak.
- Pejabat hanya melihat tugas pada tahap aktifnya. Tugas pejabat berikutnya tidak tampil sebagai tugas aktif.
- Notifikasi pada layar kunci hanya berisi kalimat umum, misalnya "Ada MI yang menunggu tanda tangan Anda".

**Desktop (pendamping):** penampil berkas di kiri, panel keputusan di kanan.

**Pengaturan kontras dan sentuhan:** tombol sentuh cukup besar, fokus papan ketik terlihat, dan kontras jelas.

## 5. Templat MI 063

- Dua halaman sesuai contoh 063/MI/SEK/CBD/XII/2026. Halaman pertama memuat naskah, kolom Pemohon, dan tiga kolom Disetujui. Halaman kedua memuat lampiran rincian.
- Orientasi tiap halaman dipertahankan. Tabel dan lampiran tidak boleh terpotong. Riwayat keputusan diletakkan setelah lampiran.
- Tujuan diambil dari kolom Kepada pada versi beku (Keuangan).
- Kolom Cc tidak membuat tugas persetujuan tambahan.
- Nomor 063 hanya contoh bentuk. Nomor uji diterbitkan terpisah dan diberi tanda SIMULASI.
- Format nomor: `{urut minimal 3 digit}/{kode jenis}/{kode divisi}/CBD/{bulan Romawi}/{tahun}`, contoh uji `008/MI/BIS/CBD/II/2027`.
- Kode SEK mengacu pada Sekretariat dan tidak dipetakan otomatis ke PUSAT atau SDM.
