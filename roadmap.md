# Roadmap Perbaikan — Wealthly Capital

Hasil audit: `D:\wealthly-capital` (frontend Next.js 16 + backend PHP terpisah).
Semua nomor temuan mengacu ke daftar audit sebelumnya.

## Prinsip

Urutan dibuat dari risiko terbesar ke terkecil.
**Fase 0 wajib selesai sebelum menyentuh kode.** Tanpa ini, perbaikan frontend tidak menutup celah.

## Fase 0 — Verifikasi backend — ✅ SELESAI (13 Des 2026)

Backend diperiksa di `C:\xampp\htdocs\api_wealthly` (20 file PHP, 2.144 baris).
Uji HTTP langsung tidak bisa dijalankan: Apache/MySQL sedang mati. Verifikasi ini dari membaca kode.

| # | Tugas | Temuan | Hasil | Bukti |
|---|---|---|---|---|
| 0.1 | Endpoint tulis memeriksa token? | 1 | ✅ LULUS | Semua endpoint tulis dan baca memanggil `require_auth_user()`. Identitas diambil dari token HMAC, bukan dari body. Bila body memuat `id_user` yang beda dengan token, server balas 403. |
| 0.2 | Server memvalidasi ulang nominal dan saldo? | 3 | ⚠️ SEBAGIAN | Saldo dicek dan dipotong atomik dalam transaksi DB. Paket dibaca ulang dari `tb_paket`. **Tetapi ada celah:** bila `id_produk` tidak ada di `tb_paket`, server memakai `nominal`, `profit_harian`, dan `durasi_hari` kiriman klien apa adanya (`buy_invest.php` baris 28-33). Akibatnya user bisa membuat paket palsu: bayar Rp 1, profit Rp 1.000.000 per hari. |
| 0.3 | Token punya masa berlaku dan bisa dicabut? | 2, 8 | ❌ GAGAL | Token HMAC berlaku 30 hari, tetapi tidak ada daftar cabut dan tidak ada endpoint logout. Ganti password tidak membatalkan token lama. |
| 0.4 | Tinjauan hukum skema profit harian + referral | 20 | ⏳ BELUM | Butuh keputusan bisnis dan penasihat hukum. Tidak bisa diselesaikan dari kode. |

### Temuan baru dari verifikasi backend

| # | Temuan | Bukti | Tingkat |
|---|---|---|---|
| B1 | Celah paket palsu di `buy_invest.php`: jatuh ke nilai kiriman klien bila `id_produk` tidak ada di DB | baris 28-33 | Kritis |
| B2 | `admin.php` memakai password default `admin` / `test` bila env kosong, dibandingkan sebagai teks biasa, tanpa batas percobaan, tanpa CSRF | baris 12-13, 21 | Kritis |
| B3 | `pga.php` menyimpan kredensial payment gateway di dalam kode: `merchantUid` dan `clientName` | baris 10-13 | Kritis |
| B4 | PIN tidak pernah diperiksa di server. `withdraw.php` dan `buy_invest.php` tidak memverifikasi PIN. PIN hanya ada di DB dan di UI | `grep pin` | Tinggi |
| B5 | Tidak ada `.env` dan `.htaccess`. DB memakai `root` tanpa password sebagai default | `koneksi.php` baris 18-22 | Tinggi |
| B6 | Berkas catatan ikut terbuka di web root: `Hasil.txt` (77 KB), `Continuing Phase 8B...txt` (176 KB), satu tangkapan layar | `ls` folder API | Tinggi |
| B7 | Folder `upload/bukti_transfer/` dapat diakses publik, tanpa proteksi direktori | `upload_bukti.php` | Sedang |
| B8 | `login.php` dan `register.php` memakai `Access-Control-Allow-Origin: *`, tanpa pembatas percobaan login, tanpa syarat panjang password | baris 2 di kedua file | Sedang |

**Kesimpulan Fase 0:** temuan audit nomor 1 (endpoint tulis tanpa auth) **tidak terbukti** pada kode backend saat ini. Backend sudah dikeraskan. Namun muncul 3 celah kritis baru (B1, B2, B3) yang harus ditutup sebelum rilis.

**Aturan gerbang tetap berlaku:** B1, B2, B3 wajib beres sebelum fitur baru.

## Fase 1 — Keamanan dan uang (3–5 hari)

| # | Tugas | Temuan | Ukuran |
|---|---|---|---|
| 1.0 ✅ | **Backend:** hapus jalur cadangan di `buy_invest.php`. Tolak permintaan bila `id_produk` tidak ada di `tb_paket` | B1 | Kecil |
| 1.1 ✅ | **Backend:** `admin.php` wajib baca `ADMIN_PASSWORD` dari env, tolak login bila env kosong, pakai `password_verify`, tambah batas percobaan dan token CSRF | B2 | Sedang |
| 1.2 ✅ | **Backend:** pindahkan `merchantUid` di `pga.php` ke env | B3 | Kecil |
| 1.3 ✅ | **Backend:** verifikasi PIN di `withdraw.php` dan `buy_invest.php`; atau hapus fitur PIN bila tidak dipakai | B4 | Sedang |
| 1.4 ✅ | **Backend:** tambah `.env`, `.htaccess`, dan pindahkan `Hasil.txt`, berkas `.txt`, serta `.png` keluar dari web root | B5, B6 | Kecil |
| 1.5 ✅ | **Backend:** cegah akses langsung ke `upload/bukti_transfer/` | B7 | Kecil |
| 1.6 ✅ | **Backend:** batasi percobaan login dan register, dan pakai daftar origin yang diizinkan di CORS | B8 | Sedang |
| 1.7 ✅ | **Frontend:** tangani 401 di satu helper fetch: hapus sesi, arahkan ke `/login`. Selesai sebagai `app/lib/apiClient.ts` | 2 | Sedang |
| 1.8 ✅ | **Frontend:** sambungkan ubah PIN dan ubah password ke `update_security.php`, atau sembunyikan menunya sampai siap | 5 | Sedang |
| 1.9 ✅ | **Frontend:** ganti rekening dan QR statis dengan data dari server per transaksi. Backend: tabel `tb_pengaturan`, `get_pengaturan.php`, halaman `?page=bank`. Frontend: `PaymentModal.tsx` membaca data itu saat modal dibuka, dengan nilai bawaan bila kosong atau gagal | 4 | Sedang |
| 1.10 ✅ | `logout.php` + pencabutan token. Frontend memanggilnya sebelum hapus `localStorage` | 2, 8 | Sedang |
| 1.11 ✅ | **Frontend:** security header (CSP, HSTS, frame policy) di `next.config.ts` | 15 | Kecil |
| 1.12 ✅ | **Backend:** `AUTH_SECRET` dibaca langsung dari `.env` lewat `wealthly_env()` di `env.php`, bukan `getenv()`. Nilai cadangan `WEALTHLY_SECURE_AUTH_SECRET_2026` dihapus; bila kosong, server balas 500 dengan pesan jelas. Sebelumnya `getenv()` di Apache Windows kadang kosong karena tiap thread punya salinan environment sendiri, jadi token sah ditolak 401 secara acak (± 1 dari 3 request) | — | Kecil |

## Fase 2 — Bug dan kebenaran (1–2 hari)

| # | Tugas | Temuan | Ukuran |
|---|---|---|---|
| 2.1 | Perbaiki `border${borderColor}` -> `border ${borderColor}` (2 tempat: `app/page.tsx:1036`, `:1081`) | 6 | Sangat kecil |
| 2.2 | Tampilkan error saat simpan profil gagal | 7 | Kecil |
| 2.3 | Ganti `window.location` dengan `router.push` | 8 | Kecil |
| 2.4 | Perbaiki metadata: judul, deskripsi, `lang="id"` | 9 | Kecil |
| 2.5 ✅ | Tulis ulang README dan perbaiki nama paket `waelthly-capital` | 10 | Kecil |
| 2.6 | Buang `any` di file yang disentuh, hapus 8 peringatan lint | 13 | Kecil |

## Fase 3 — Struktur dan kualitas (4–6 hari)

| # | Tugas | Temuan | Ukuran |
|---|---|---|---|
| 3.1 | Pecah `page.tsx` per layar + hook data (satu file per layar) | 11 | Besar |
| 3.2 | Buat satu helper `apiFetch` dengan tipe respons | 11, 18 | Sedang |
| 3.3 | Hapus `recharts` | 12 | Sangat kecil |
| 3.4 | Simpan pilihan tema | 17 | Kecil |
| 3.5 | Rapikan `globals.css` yang menimpa warna body | 16 | Kecil |
| 3.6 | Tambah `aria-label`, perbaiki toggle, gaya fokus, ukuran teks | 19 | Sedang |

## Fase 4 — Rilis (1–2 hari)

| # | Tugas | Temuan | Ukuran |
|---|---|---|---|
| 4.1 | Hapus origin dev `192.168.1.5` dari `next.config.ts` | 14 | Sangat kecil |
| 4.2 ✅ | Buat `.env.example` dan dokumentasikan `NEXT_PUBLIC_API_URL` | 15 | Kecil |
| 4.3 ✅ | Uji manual semua alur: login, deposit, invest, tarik, logout. 14 dari 14 alur lulus (rincian di `roadmap-frontend.md`) | - | Sedang |
| 4.4 | Uji di layar ponsel dan desktop | - | Kecil |

## Urutan singkat

```
Fase 0 (backend) -> Fase 1 (keamanan) -> Fase 2 (bug, 1 hari)
   -> Fase 3 (struktur) -> Fase 4 (rilis)
```

**Aturan gerbang:** jangan mulai Fase 3 sebelum Fase 1 selesai.
Refactor besar sebelum keamanan beres hanya menambah risiko.

Total perkiraan: **10–17 hari kerja**, di luar pekerjaan backend.
