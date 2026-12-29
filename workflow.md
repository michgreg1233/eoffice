# Workflow Pengembangan E-Office KOPJAS CBD

Dokumen ini menjelaskan alur kerja pengembangan untuk folder ini. Isi folder `docs/` adalah rujukan utama. Jika ada pertentangan dengan spesifikasi v1.1 (Prompt_Claude_EOffice_CBD.txt), spesifikasi yang berlaku dan pertentangan dicatat di `docs/task.md`.

Status saat ini: folder ini belum berisi kode dan belum menjadi repositori git. Aturan commit dan branch di bawah berlaku setelah repositori dibuat.

## 1. Perencanaan

- Setiap pekerjaan dimulai dari satu item di `docs/task.md`.
- Keputusan yang belum final ditulis sebagai "belum diputuskan" dan tidak diimplementasikan.
- Keputusan yang mengubah lingkup, peran, penomoran, atau rute wajib disetujui pemilik proyek (Michael) sebelum kode ditulis.
- Nilai berlabel "usulan" dalam rencana dipakai sebagai nilai awal yang dapat diatur, bukan keputusan final.

## 2. Pembangunan

- Backend memakai Go dengan API berversi. Frontend web memakai React yang responsif. Aplikasi HP di folder `mobile/` memakai API yang sama.
- Aplikasi HP Android dan iOS adalah target utama pengalaman ponsel. Teknologinya React Native dengan Expo, dipilih Michael pada 29 Desember 2026. Build iOS membutuhkan Mac atau layanan build cloud. Editor yang disarankan: VS Code.
- Kerjakan satu alur fungsional sampai utuh sebelum menambah modul lain. Alur pertama: login, permintaan nomor, MI tiga Direksi, PDF final, dan jejak audit.
- Aturan proses ditempatkan terpisah dari handler HTTP dan tampilan.
- Ikuti `docs/agent.md` untuk batasan dan konvensi.

## 3. Review

- Setiap perubahan ditinjau sebelum digabung. Pemeriksaan minimum:
  - kesesuaian dengan `docs/security.md` (izin di server, penomoran, jejak audit);
  - kesesuaian dengan `docs/design.md` (skema dan alur status);
  - tidak ada data nyata, rahasia, atau aset tanda tangan di dalam perubahan.
- Perubahan yang menyentuh penomoran, otorisasi, atau alur tanda tangan ditinjau paling sedikit dua kali.

## 4. Uji

- Uji otomatis mencakup aturan domain, akses, dan transaksi bersamaan. Acuannya adalah skenario U01 sampai U22 di spesifikasi.
- Catat hasil aktual berupa perintah dan keluarannya. Jangan menulis "lolos" tanpa hasil yang dijalankan.
- Uji pada perangkat nyata Android dan iOS belum dilakukan dan dicatat terpisah dari uji simulasi.

## 5. Rilis demo

- Demo Tahap 1 berupa satu MI dengan tiga Direksi (templat 063) dan data sintetis.
- Setiap nomor, PDF, dan layar di lingkungan uji diberi tanda SIMULASI.
- Dilarang menghubungkan layanan produksi, mengirim pesan sungguhan, atau menerbitkan nomor resmi.
- Syarat rilis demo: uji yang ditandai pada `docs/task.md` lolos dan hasilnya tercatat.

## 6. Aturan commit dan branch (berlaku setelah repositori dibuat)

- Branch utama bernama `main`. Pekerjaan dikerjakan di branch fitur dengan nama `fitur/<ringkas>`, misalnya `fitur/nomor-mi`.
- Satu commit berisi satu perubahan yang logis.
- Format pesan commit: `tipe: ringkasan`, dengan tipe `feat`, `fix`, `docs`, `test`, `refactor`, atau `chore`.
- Jangan commit rahasia (file `.env`, kunci, sandi), aset tanda tangan, atau data nasabah.
- Jangan force push ke `main` dan jangan menulis ulang riwayat branch yang sudah dibagikan.
- Berkas Excel asli tidak disimpan di repositori. Dua register hanya dibaca untuk simulasi impor.

## 7. Cara memakai folder docs

- `docs/agent.md`: aturan untuk agen AI yang mengerjakan kode.
- `docs/security.md`: kebutuhan keamanan, hak akses, penomoran, jejak audit, dan data pribadi.
- `docs/design.md`: arsitektur, skema data, alur status MI, dan tampilan utama.
- `docs/task.md`: daftar tugas Tahap 1 dengan kotak centang. Kotak dicentang hanya setelah hasilnya diperiksa.
- Setiap perubahan pada aturan yang tercantum di docs wajib memperbarui dokumen yang bersangkutan dalam perubahan yang sama.

## 8. Sumber

- Spesifikasi: `Prompt_Claude_EOffice_CBD.txt` (v1.1) di berkas proyek.
- Visual: `Konsep_EOffice_CBD.pdf`.
- Rencana: https://claude.ai/artifact/BgtjPESMkyFfjcJP8tCbQe
- Dua register Excel: `EOFFICE KOPJAS CBD Ver.1.xlsx` dan `EOFFICE KOPJAS CBD Ver.Sekretariat.xlsx`.
