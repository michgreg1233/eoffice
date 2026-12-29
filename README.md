# E-Office KOPJAS CBD: Kerangka Tahap 1 (SIMULASI)

Kerangka awal ini hanya berisi pemeriksaan kesehatan API dan layar navigasi HP. Belum ada login, penomoran, atau alur MI. Semua data bersifat simulasi.

## Prasyarat

- Go 1.22 atau lebih baru
- Node.js 20 atau lebih baru dengan npm

## Backend (Go)

```
cd backend
go test ./...
go run ./cmd/server
```

Server berjalan di `:8080`. Alamat dapat diganti dengan variabel `EOFFICE_ADDR`.

Uji manual:

```
curl http://localhost:8080/api/v1/health
```

Hasil yang diharapkan: `{"status":"ok","versi":"0.1.0","mode":"SIMULASI"}`

## Frontend (React)

```
cd frontend
npm install
npm test
npm run dev
```

Saat `npm run dev` berjalan, permintaan `/api` diteruskan ke backend di `localhost:8080`. Jalankan backend lebih dahulu.

## Belum termasuk

- Basis data PostgreSQL dan migrasi (task.md bagian A)
- Login dan akun uji (bagian B)
- Seluruh alur MI dan penomoran (bagian C sampai G)
- Aplikasi HP Android dan iOS
