# Parkirin (SmartPark Web)

Sistem reservasi parkir berbasis web - tugas Komputasi Awan dan Terdistribusi (Telkom University).

```
frontend/   HTML + CSS + JavaScript (SPA, statis)    -> disajikan Nginx / static host
backend/    Node.js + Express (REST API, HTTP+JSON)  -> port 3000
scripts/    deploy.sh (pasang di EC2), monitor.sh (cek kondisi server)
```
Data disimpan di memori (objek JavaScript, tanpa database) dan kembali ke data awal saat server restart.

## Menjalankan lokal
```bash
cd backend && cp .env.example .env && npm install && npm run dev   # http://localhost:3000
cd frontend && python3 -m http.server 8080      # http://localhost:8080
```
Akun demo: `demo@parkirin.id` / `Demo1234`.

## Prinsip Twelve-Factor yang diterapkan
| Faktor | Penerapan |
|---|---|
| I. Codebase | Satu repo Git (`frontend/`, `backend/`, `scripts/`), satu basis kode untuk lokal, EC2, dan Vercel |
| II. Dependencies | `backend/package.json` + `package-lock.json`, dipasang dengan `npm ci`; `node_modules/` tidak di-commit |
| III. Config | Back-end: `backend/src/config.js` membaca environment variable (`.env` lokal, contoh di `.env.example`). Front-end: `frontend/config.js` memilih lingkungan dari hostname |

## Endpoint utama
| Method | Path | Keterangan |
|---|---|---|
| GET | /api/health | health check (dipakai load balancer) |
| POST | /api/auth/register, /api/auth/login | daftar dan masuk (token bertanda tangan) |
| GET | /api/locations, /api/dashboard | lokasi parkir dan ringkasan |
| POST/GET | /api/bookings | buat booking, riwayat (filter `q`, `status`) |
| GET | /api/bookings/:id/qr | QR code tiket (SVG) |
| DELETE / PATCH | /api/bookings/:id, /api/bookings/:id/finish | batalkan / selesai |

## Deploy di EC2 (Ubuntu 24.04)
```bash
sudo bash scripts/deploy.sh https://github.com/<username>/parkirin.git
bash scripts/monitor.sh
```

## Deploy front-end di Vercel (PaaS)
Folder `frontend/` adalah situs statis. Di Vercel: Import repo -> **Root Directory** = `frontend`, Framework Preset = Other, kosongkan Build Command. Halaman profil tim: `/#/team`.
Catatan: front-end HTTPS (Vercel) tidak boleh memanggil API HTTP; isi `production.api` di `frontend/config.js` dengan alamat API ber-HTTPS, dan set `CORS_ORIGIN` di back-end ke domain Vercel.
