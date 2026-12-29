# Strategi dan Daftar Uji Tahap 1

Berkas ini menjelaskan cara menguji demo pertama (satu MI dengan tiga tanda tangan Direksi). Nomor uji U01 sampai U22 mengacu pada spesifikasi v1.1 bagian 08 dan dicatat juga di `task.md`.

Aturan utama: sebuah uji dinyatakan lolos hanya jika sudah dijalankan dan hasilnya tercatat. Jangan menandai uji lolos dari perkiraan.

## 1. Strategi

Lapisan uji, dari yang paling cepat:

1. **Uji unit domain**: aturan proses (status, urutan tahap, validasi nilai rupiah, format nomor, pergantian bulan dan 999 ke 1000). Tidak memakai basis data.
2. **Uji API**: endpoint lewat `httptest` di Go. Memeriksa kode status, bentuk respons, dan penolakan 403, 404, 409, dan 422.
3. **Uji integrasi basis data**: PostgreSQL sungguhan dengan transaksi, baris penghitung terkunci, dan batas unik. Dijalankan terhadap basis data uji, bukan produksi.
4. **Uji konkurensi**: permintaan bersamaan ke satu seri nomor, dan keputusan bersamaan pada satu tugas.
5. **Uji antarmuka**: Vitest dan Testing Library untuk komponen React, termasuk navigasi HP.
6. **Uji penerimaan (UAT)**: skenario U01 sampai U22 dengan akun uji per peran, dijalankan manual dan dicatat hasilnya.
7. **Uji perangkat nyata**: Android dan iOS, termasuk latar belakang, tertutup, luring, dan izin push ditolak. Bagian ini dicatat terpisah karena tidak bisa dijalankan dari sandbox.

Prinsip:

- Setiap aturan keamanan di `security.md` harus punya minimal satu uji yang menolak akses tanpa izin.
- Setiap aturan penomoran harus punya uji konkurensi.
- Data uji bersifat sintetis dan diberi tanda SIMULASI. Tidak ada data nasabah, nomor rekening, atau citra tanda tangan asli.
- Nomor 063 hanya dipakai sebagai acuan bentuk. Nomor uji diterbitkan terpisah.

## 2. Cara menjalankan tes

### Backend (Go)

Prasyarat: Go 1.22 atau lebih baru.

```
cd backend
go vet ./...
go test ./...
```

Uji yang ada saat ini:

- `TestHealthMengembalikanStatusOK`: GET `/api/v1/health` mengembalikan 200 dan status `ok`.
- `TestHealthMenolakMetodeSelainGET`: POST ke endpoint yang sama mengembalikan 405.

Untuk menjalankan server secara manual:

```
go run ./cmd/server
curl http://localhost:8080/api/v1/health
```

### Frontend (React)

Prasyarat: Node.js 20 atau lebih baru dan npm.

```
cd frontend
npm install
npm test
npm run build
```

Uji yang ada saat ini:

- Lima menu HP tampil dan tanda SIMULASI terlihat.
- Menu yang dipilih menerima `aria-current="page"`.
- Pesan "API tidak terhubung" tampil jika permintaan gagal.

Catatan: `npm test` menjalankan `vitest run` sekali, tanpa mode pantau.

## 3. Daftar uji dan status

Status yang dipakai: **Belum ada** (uji belum ditulis), **Ditulis** (uji sudah ada tetapi belum dijalankan terhadap fitur), **Lolos** (sudah dijalankan dan hasilnya tercatat). Sampai baris ini ditulis, belum ada satu pun uji U01 sampai U22 yang berstatus Lolos.

| No | Skenario ringkas | Lapisan utama | Bagian task.md | Status |
|---|---|---|---|---|
| U01 | MI dari BIS dikirim, SDM menerbitkan nomor, dokumen belum bisa diunduh sebagai final | API, UAT | C, F | Belum ada |
| U02 | Pengaju OPS tidak bisa membuka MI rahasia BIS lewat pencarian, URL, pratinjau, ekspor, atau API | API, keamanan | B | Belum ada |
| U03 | Dua petugas memutus bersamaan dan klik ganda menghasilkan satu nomor; 50 permintaan bersamaan menghasilkan urutan unik | Integrasi, konkurensi | C | Belum ada |
| U04 | Pergantian bulan, tahun, 999 ke 1000, dua divisi, pembatalan, nomor historis, periode tertutup | Unit domain, integrasi | C | Belum ada |
| U05 | Pejabat kedua tidak bisa memutus sebelum tahap pertama selesai; PDF final hanya satu | API, konkurensi | E | Belum ada |
| U06 | Satu tolak dan satu setuju bersamaan; versi ditolak, tugas sisa tertutup, tanpa PDF final; tolak tanpa alasan gagal | API, konkurensi | E | Belum ada |
| U07 | ACC dengan catatan kosong gagal; syarat sebelum pelaksanaan menahan pelaksanaan | Unit domain, API | E | Belum ada |
| U08 | Revisi nominal setelah tanda tangan pertama; versi 2 tidak mewarisi tanda tangan; tautan lama tidak bisa dipakai | API | E | Belum ada |
| U09 | Pengaju tidak bisa menyetujui sendiri; admin tidak bisa menempelkan tanda tangan; akun nonaktif tidak bisa memutus; pengganti memakai identitasnya sendiri; monitoring hanya baca | API, keamanan | B, E | Belum ada |
| U10 | Surat masuk tanpa nomor diteruskan ke dua PIC; surat masuk dan keluar tertaut; satu PIC selesai tidak menutup PIC lain | API, UAT | Tahap 2 | Belum ada |
| U11 | Divisi hanya meminta nomor; Sekretariat melengkapi naskah dan bukti kirim; tanpa bukti status belum Terkirim | API, UAT | Tahap 2 | Belum ada |
| U12 | Pengguna di luar Sekretariat ditolak saat mengajukan PKS; pengingat PKS terkirim sekali per jadwal | API | Tahap 2 | Belum ada |
| U13 | Impor dua berkas sintetis dua kali; salinan tertaut sekali; konflik lintas bulan tertahan; tidak ada data PK atau akad | Impor simulasi | Tahap 3 | Belum ada |
| U14 | Berkas historis yang belum ada ditandai; konversi gagal tidak menghasilkan PDF palsu; pembuatan ulang PDF tidak menduplikasi tanda tangan atau nomor | Integrasi, UAT | F | Belum ada |
| U15 | Setiap angka monitoring membuka daftar yang sesuai; MI tidak terhitung dua kali; tenggat memicu pengingat tanpa persetujuan otomatis | API, UAT | G | Belum ada |
| U16 | Cadangan uji dipulihkan; arsip terbuka sesuai hak; nomor baru tidak mengulang nomor lama | Operasional | I | Belum ada |
| U17 | Skenario MI 063 lengkap: pengaju, tiga Direksi, Keuangan, dan akun tanpa hak; indikator 0/3, 1/3, 2/3, 3/3 | UAT, API | E, G | Belum ada |
| U18 | Tahap Pak Ari melewati tenggat uji; hanya Pak Ari yang menerima pengingat; Pak Taofik tidak bisa memutus lebih awal | API, unit domain | E, G | Belum ada |
| U19 | Revisi lampiran di tahap kedua; penolakan di kasus terpisah; alasan hanya tampak di aplikasi; tidak ada kiriman ke Keuangan | API, UAT | E | Belum ada |
| U20 | Gagal PDF lalu gagal kirim, lalu diulang; Keuangan menerima satu paket utuh; divisi lain tidak menerima kiriman otomatis | Integrasi, UAT | F | Belum ada |
| U21 | Notifikasi terbaca, diterima, dibaca, diambil, dan selesai sebagai peristiwa berbeda; dua petugas berebut satu tugas | API, UAT | G | Belum ada |
| U22 | Uji HP: aplikasi aktif, latar belakang, tertutup, tanpa izin push, luring, pindah akun | Perangkat nyata | H | Belum ada |

Catatan untuk U22: uji pada perangkat nyata Android dan iOS belum dilakukan. Bagian tanpa izin push, luring, dan latar belakang hanya bisa dijalankan dengan layanan simulasi pada tahap ini.

## 4. Uji untuk demo pertama

Demo Tahap 1 dinyatakan lolos hanya jika uji berikut berstatus Lolos dengan hasil tercatat:

- U01, U05, U07, U08, U09, U17, U18, U19, U20 (sesuai syarat "Selesai jika" untuk Tahap 1 di rencana Claude Doc, bagian "Urutan tahap dan bukti selesai")
- Uji tambahan dari `task.md` untuk penomoran dan pengiriman ke Keuangan

Jika salah satu gagal, demo tidak dinyatakan lolos. Catat kegagalan dengan perintah, keluaran, dan langkah reproduksi.

## 5. Cara mencatat hasil

Setiap sesi uji ditulis dengan format berikut:

- Tanggal dan waktu WIB
- Nomor uji dan judul
- Akun uji yang dipakai
- Kondisi awal
- Langkah yang dijalankan
- Hasil yang diharapkan
- Hasil aktual, termasuk perintah dan keluaran
- Status: Lolos, Gagal, atau Tertunda
- Bukti: tangkapan layar atau log, tanpa data sensitif

Hasil uji tidak boleh menyalin data nasabah, nomor rekening, atau citra tanda tangan.

## 6. Hal yang belum diuji

- Perangkat Android dan iOS nyata.
- Layanan push sungguhan.
- Pemulihan dari cadangan produksi (tidak ada cadangan produksi dalam tahap ini).
- Impor dari dua register Excel (Tahap 3).
