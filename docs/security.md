# Kebutuhan Keamanan

Berkas ini merangkum kebutuhan keamanan dari spesifikasi v1.1 (bagian 01, 02, 03, 04, dan 07). Semua izin diperiksa di server. Yang tidak secara eksplisit diizinkan berarti ditolak.

## 1. Login dan sesi

- Setiap pegawai memakai akun individu. Akun bersama tidak diizinkan.
- HTTPS wajib di produksi. Sesi dilindungi dan kedaluwarsa.
- Percobaan login dibatasi.
- Autentikasi multifaktor wajib untuk peran sensitif.
- Akun nonaktif tidak dapat memutus keputusan apa pun.

## 2. Peran dan hak akses

Satu orang boleh memiliki beberapa peran. Setiap peran dibatasi oleh unit, klasifikasi, dan masa berlaku. Riwayat jabatan disimpan.

| Peran | Boleh | Tidak boleh |
|---|---|---|
| Pengaju divisi | Membuat draf, meminta nomor, mengirim sekali, merevisi, melacak permintaan sendiri | Menerbitkan nomor, menyetujui MI sendiri |
| Penyetuju nomor MI | Menerbitkan, mengembalikan, atau menolak nomor pada permintaan yang ditugaskan | Memutus isi MI, menyetujui nomor permintaannya sendiri |
| Direksi (penanda tangan) | Setuju, ACC dengan catatan, minta revisi, tolak, hanya pada tugas aktif | Memutus sebelum giliran, memutus versi lama |
| Petugas divisi tujuan | Membaca, mengambil tugas, memproses, menyelesaikan dengan bukti | Melihat MI sebelum final |
| Tembusan | Membaca salinan final yang dibagikan | Memutus, mengubah status baca divisi tujuan |
| Sekretariatan | Peran pengaju, ditambah register surat keluar dan PKS pada Tahap 2 | Menyetujui isi MI |
| Monitoring | Melihat antrean, umur tugas, dan statistik sesuai cakupan | Mengubah status, menerbitkan nomor, menandatangani |
| Admin sistem | Mengelola akun, jabatan, rute, templat, kalender | Memakai tanda tangan orang lain, memberi hak kepada diri sendiri, membuka semua arsip secara bawaan |

Aturan tambahan:

- Pengaju tidak boleh menjadi pemberi persetujuan akhir atas MI sendiri, dan tidak boleh menyetujui nomor permintaannya sendiri.
- Operator yang hanya menyalin data permintaan divisi tidak berubah menjadi pemohon.
- Pejabat hanya dapat memutus tugas aktif pada versi aktif.
- Pengganti memakai identitas dan tanda tangannya sendiri, dengan dasar pelimpahan yang tercatat. Tanda tangan pejabat yang digantikan tidak boleh dipakai.
- Tidak ada satu peran pun yang secara bawaan boleh membuka isi MI berklasifikasi Rahasia. Akses hanya lewat penugasan atau pemberian akses khusus.
- Perubahan wewenang sensitif memerlukan verifikasi kedua dan dicatat.
- Pencabutan wewenang berlaku juga untuk tautan lama dan tugas yang belum diputus.
- Penugasan ulang harus melalui otorisasi tercatat. Jika rute beku berubah, persetujuan diulang pada versi baru.

## 3. Penomoran

- Nomor hanya terbit saat persetujuan administratif. Penerbitan berjalan dalam satu transaksi PostgreSQL dengan baris penghitung terkunci.
- Batas unik pada (organisasi, seri, tahun, urut) dan nomor lengkap yang sudah dinormalisasi.
- Setiap permintaan memiliki kunci idempotensi. Klik ganda mengembalikan hasil yang sama.
- Nomor yang dibatalkan, ditolak setelah terbit, atau pernah terpakai tidak didaur ulang.
- Pembatalan memerlukan pejabat berwenang, alasan, dan waktu.
- Tanggal mundur dilarang. Periode tertutup dilarang secara bawaan.
- Januari kembali ke urut 001 pada tahun baru. Setelah 999 menjadi 1000.
- Kode SEK disetujui untuk Sekretariat dengan seri baru mulai 001 pada Desember 2026. Riwayat seri belum dikonfirmasi.
- Petugas penyetuju nomor MI belum diputuskan. Pemisahan tugas harus tetap terjaga setelah keputusan dibuat.

## 4. Jejak audit

- Setiap kejadian mencatat aktor, jabatan saat itu, waktu server (WIB), objek, versi, perubahan, dan alasan.
- Yang dicatat mencakup: perubahan hak, pembuatan nomor, keputusan, pembatalan, akses berkas, ekspor, dan impor.
- Log tidak dapat diubah atau dihapus lewat aplikasi.
- Kredensial, aset tanda tangan, dan isi sensitif tidak masuk ke log umum.

## 5. Berkas dan unggahan

- Validasi jenis, ukuran, dan isi setiap unggahan. Berkas masuk karantina dan dipindai sebelum tayang.
- Berkas privat disimpan dengan nama acak. Tautan unduh berumur terbatas dan izinnya diperiksa saat dibuka.
- Formula berbahaya di ekspor Excel dinetralkan.
- Konversi DOCX ke PDF dilakukan di lingkungan privat.
- Berkas asli, pratinjau, dan PDF final disimpan terpisah.
- Versi PDF final menyimpan sidik berkas. Berkas final tidak boleh ditimpa.
- Acuan implementasi: OWASP Authorization Cheat Sheet, Transaction Authorization Cheat Sheet, dan File Upload Cheat Sheet.

## 6. Tanda tangan dan verifikasi

- Tanda tangan adalah persetujuan internal, bukan tanda tangan elektronik tersertifikasi. Jangan dilabeli sebagai TTE tersertifikasi.
- Verifikasi ulang per tindakan memakai passkey atau OTP sekali pakai yang terikat ke akun, keputusan, tugas, dan versi. Masa berlaku dan jumlah percobaan dibatasi. OTP tidak disimpan.
- Yang disimpan per keputusan: nama, jabatan saat itu, waktu server, ID keputusan, sidik isi, versi, dan hasil verifikasi.
- Aset tanda tangan disimpan terenkripsi dan privat. Tidak ada galeri, tautan mentah, atau fitur mengambil gambar tanda tangan orang lain.
- Unduhan final diblokir sampai semua tugas wajib menyetujui versi aktif.
- Kode verifikasi atau QR bersifat privat dan membawa token acak. Pemeriksaan memerlukan login dan izin sesuai cakupan. Tidak menampilkan isi, nama pihak, nominal, atau tautan unduh ke publik.

## 7. Data pribadi dan rahasia

- Data uji tidak berisi data nasabah, nomor rekening, nominal pembayaran asli, atau citra tanda tangan asli.
- Arsip dan rahasia tidak diunggah ke layanan eksternal.
- Rahasia disimpan di konfigurasi lingkungan, tidak di kode atau repositori.
- Klasifikasi dokumen: Internal, Terbatas, dan Rahasia.
- Notifikasi layar kunci tidak memuat nomor rekening, nominal, isi, perihal, nama individu, catatan, atau lampiran. Isi baru tampil setelah login dan pemeriksaan izin.
- Email dan WhatsApp nonaktif secara bawaan dan tidak membawa lampiran rahasia.

## 8. Cadangan dan pemulihan

- Cadangan basis data dan berkas dibuat bersama agar tetap konsisten.
- Pemulihan diuji sebelum peralihan. Uji U16 memastikan arsip terbuka sesuai hak dan nomor baru tidak mengulang nomor lama.
- Langkah cadangan dan pemulihan didokumentasikan di panduan terpisah.
