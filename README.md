# Wealthly Capital — Frontend

Aplikasi web investasi Wealthly Capital. Repo ini hanya berisi frontend Next.js. Data, autentikasi, dan semua logika uang ada di backend PHP terpisah.

## Teknologi

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- lucide-react (ikon)

## Halaman

| Rute | Isi |
|---|---|
| `/` | Dashboard. Berisi layar beranda, deposit, tarik dana, portofolio, jaringan, riwayat, profil, dan keamanan. |
| `/login` | Masuk |
| `/register` | Pendaftaran dua langkah |

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Perintah lain:

```bash
npm run build   # build produksi
npm run start   # jalankan hasil build
npm run lint    # ESLint
npx tsc --noEmit  # cek tipe
```

## Konfigurasi API

Alamat backend diatur di `app/apiConfig.ts`:

1. `NEXT_PUBLIC_API_URL` bila diisi.
2. Bawaannya `http://localhost/api_wealthly`.

Salin `.env.example` menjadi `.env.local`, lalu isi nilainya bila backend berada di alamat lain.

## Backend

Backend PHP berada di luar repo ini, contohnya `C:\xampp\htdocs\api_wealthly`. Frontend memanggil endpoint berikut:

`login.php`, `register.php`, `logout.php`, `get_user.php`, `get_katalog.php`, `get_investasi.php`, `get_notifikasi.php`, `get_jaringan.php`, `riwayat.php`, `deposit.php`, `withdraw.php`, `buy_invest.php`, `update_bank.php`, `update_profile.php`, `update_security.php`, `upload_bukti.php`, `read_notif.php`, `lihat_bukti.php`.

Semua endpoint yang menyentuh data user memerlukan token. Token dikirim lewat header `X-Auth-Token` dan disimpan di `localStorage` setelah login.

## Aturan bisnis

- Setiap user memerlukan PIN 6 angka untuk membeli paket dan menarik dana. PIN disetel di menu Keamanan & PIN.
- Deposit minimal Rp 10.000. Penarikan minimal Rp 50.000.
- Harga paket, profit harian, dan durasi diambil dari database, bukan dari klien.

## Status keamanan

Backend sudah memakai prepared statement, token bertanda tangan HMAC, verifikasi PIN, pembatas percobaan login, dan daftar origin CORS.

Yang belum selesai ada di `roadmap.md`, terutama di sisi frontend: penanganan 401, data rekening dari server, dan security header.

## Catatan

- Perubahan kode belum di-commit. Jalankan `git status` untuk melihatnya.
- Rencana perbaikan ada di `roadmap.md`.
