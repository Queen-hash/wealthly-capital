# Roadmap Frontend — Wealthly Capital

Dokumen ini hanya berisi pekerjaan yang tersisa di repo Next.js (`D:\wealthly-capital`).
Roadmap penuh, termasuk riwayat backend, ada di `roadmap.md`.

## Keadaan awal (13 Des 2026)

| Pemeriksaan | Hasil |
|---|---|
| `npx tsc --noEmit` | Lulus, 0 error |
| `npm run lint` | 0 error, 8 peringatan |
| `npm run build` | Lulus |
| Backend | Selesai sampai Fase 1 di `roadmap.md`. Semua endpoint tulis memakai token dan PIN. |
| Perubahan git | Belum di-commit: `app/page.tsx`, `app/login/page.tsx`, `app/register/page.tsx`, `next.config.ts`, `package.json`, `README.md`, `.gitignore`; belum terlacak: `app/apiConfig.ts`, `app/components/`, `.env.example`, `roadmap.md` |

**Sebelum mulai:** commit dulu perubahan yang ada. Kalau tidak, diff refactor akan bercampur dengan pekerjaan lama.

## Kelompok A — Bug cepat (paling aman, ± 2 jam)

| # | Tugas | File dan baris | Ukuran | Bukti selesai |
|---|---|---|---|---|
| A1 ✅ | `border${borderColor}` kurang spasi, jadi kelasnya `borderborder-slate-700` | `app/page.tsx:1060` dan `:1105` | Sangat kecil | Tombol kembali punya border |
| A2 ✅ | Tampilkan pesan saat simpan profil gagal | `app/components/modals/ProfileModal.tsx` (blok `personal_info`) | Kecil | Pesan error muncul, bukan diam |
| A3 ✅ | Ganti `window.location` dengan `useRouter().replace` | `app/page.tsx:114`, `app/components/modals/LogoutModal.tsx:40` | Kecil | Peringatan lint hilang, halaman tidak dimuat ulang penuh |
| A4 ✅ | Metadata: judul, deskripsi, `lang="id"` | `app/layout.tsx` | Kecil | Tab browser bertuliskan Wealthly Capital |

## Kelompok B — Autentikasi dan data (butuh backend hidup untuk uji)

| # | Tugas | File | Ukuran | Catatan |
|---|---|---|---|---|
| B1 ✅ | Kirim `X-Auth-Token` di request yang belum mengirimnya: `deposit.php`, `update_bank.php`, `read_notif.php`. Header dan `auth_token` di body sudah ditambahkan | `app/page.tsx:447`, `:997`, `:1177` | Kecil | Uji HTTP: ketiganya 200 `success` dengan token sah, 401 dengan token palsu. Tombolnya belum saya klik di browser |
| B2 ✅ | Satu helper `apiFetch` yang menangani 401: hapus sesi, arahkan ke `/login`, dan mengembalikan error yang seragam | `app/lib/apiClient.ts` (baru); dipakai di 10 fetch `page.tsx` + 4 modals | Sedang | Uji browser: sesi sah semua 200; token palsu → `localStorage` kosong dan pindah ke `/login` |
| B3 ✅ | Logout: panggil `logout.php` sebelum hapus `localStorage` | `app/components/modals/LogoutModal.tsx` | Kecil | Uji browser: `logout.php` 200, `localStorage` kosong, pindah ke `/login`, token lama balas 401 "Sesi Anda sudah berakhir" |
| B4 ✅ | Security header untuk Next.js: CSP, HSTS, `X-Frame-Options`, `Referrer-Policy` | `next.config.ts` (headers) | Kecil | Header muncul di respons `/login`; aplikasi tetap jalan di browser, tidak ada pelanggaran CSP |

## Kelompok C — Data pembayaran (butuh backend baru)

| # | Tugas | Keterangan | Ukuran |
|---|---|---|---|
| C1a ✅ | **Backend:** tabel `tb_pengaturan`, endpoint baca publik `get_pengaturan.php`, dan halaman `?page=bank` di `admin.php` untuk mengubah nama bank, nomor rekening, atas nama, serta mengunggah QRIS (PNG/JPG, maks 300 KB) | `tb_pengaturan`, `get_pengaturan.php` (baru), `admin.php` | Sedang |
| C1b ✅ | **Frontend:** `PaymentModal.tsx` membaca rekening dan QRIS dari `get_pengaturan.php`, dengan nilai bawaan bila gagal | `app/components/modals/PaymentModal.tsx` | Kecil |

**Catatan frontend C1b:** permintaan `get_pengaturan.php` dikirim setiap modal pembayaran dibuka (`apiFetch`, tanpa token). Nilai kosong atau gagal jaringan memakai nilai bawaan yang lama, jadi tampilan tidak berubah saat server belum diisi. Data URL QRIS dipakai langsung oleh `next/image` dengan `unoptimized` karena `next/image` memang melewati optimizer untuk `data:`. Uji di browser: rekening dari server (BRI / 9999 8888 77 / Uji Server) tampil benar, QRIS dari server (data URL, 228 KB) tampil, QRIS bawaan tampil saat server kosong. Semua data uji sudah dikembalikan.

**Catatan backend C1a:** `get_pengaturan.php` mengembalikan `bank_nama`, `bank_nomor`, `bank_atas_nama`, dan `qris_gambar` berupa data URL. Bila `qris_gambar` kosong, frontend memakai gambar bawaan `/qris-gopay.png`. Header CSRF dan sesi admin yang sudah ada dipakai ulang. Uji: ubah rekening, unggah QR (berkas kembali identik), tolak berkas teks, tolak berkas 400 KB, hapus QR, POST tanpa login (403).

## Kelompok D — Struktur (kerjakan setelah A dan B)

| # | Tugas | File | Ukuran |
|---|---|---|---|
| D1 | Pecah `app/page.tsx` (1.253 baris) jadi satu file per layar + hook data | `app/page.tsx` | Besar |
| D2 ✅ | Pakai `apiFetch` dari B2 di seluruh layar. Sisa `fetch` mentah hanya di `login.php` dan `register.php`, memang disengaja | semua | Sedang |
| D3 ✅ | Hapus `recharts` (terpasang, tidak pernah diimpor) | `package.json` | Sangat kecil |
| D4 ✅ | Simpan pilihan tema di `localStorage` (`tema_wealthly`), baca lagi saat halaman dibuka | `app/page.tsx` | Kecil |
| D5 | Rapikan `globals.css` yang menimpa warna `body` dengan `#020617` | `app/globals.css` | Kecil |
| D6 | Aksesibilitas: `aria-label` pada tombol ikon, toggle berupa `div` jadi `button`/`role="switch"`, gaya fokus jelas, teks `text-[10px]` dinaikkan | `app/page.tsx`, `app/components/` | Sedang |
| D7 ✅ | Hapus 6 peringatan lint: `catch` tanpa variabel di login/register, dependensi `useEffect`, dan `next/image` untuk QRIS. Sisa `any` terkonsentrasi di `page.tsx` dan ikut D1 | `app/login`, `app/register`, `app/page.tsx`, `PaymentModal.tsx` | Kecil |

## Kelompok E — Rilis

| # | Tugas | File | Ukuran |
|---|---|---|---|
| E1 ⏸ | Hapus `allowedDevOrigins: ["192.168.1.5"]`. Sudah dihapus, lalu `["192.168.1.6"]` ditambahkan lagi untuk uji dari ponsel di jaringan lokal. Hapus sebelum rilis | `next.config.ts` | Sangat kecil |
| E2 ✅ | Uji manual semua alur (lihat daftar di bawah). Hasil: 14 dari 14 lulus | — | Sedang |
| E3 | Uji di layar 360 px, 768 px, dan 1280 px | — | Kecil |

## Hasil uji manual (E2) — 14 Desember 2026

Semua alur diuji di browser lewat UI, dengan akun uji `ujie2` yang dibuat sendiri lalu dihapus setelah selesai. Saldo untuk uji diisi lewat SQL.

| Alur | Hasil |
|---|---|
| 1. Daftar akun baru | ✅ Akun masuk DB, kode referral `abujie2rio5` tampil di pesan lalu diarahkan ke `/login` |
| 2. Password salah 5 kali | ✅ Percobaan 1-5 "Password salah", percobaan ke-6 "Terlalu banyak percobaan. Coba lagi dalam 15 menit." |
| 3. Login benar | ✅ Masuk dashboard |
| 4. Setel PIN | ✅ "PIN Transaksi berhasil disetel!", PIN tersimpan sebagai hash |
| 5. Tarik tanpa PIN / PIN salah | ✅ "Masukkan PIN transaksi 6 angka." dan "Gagal: PIN transaksi salah." |
| 6. Tarik dengan PIN benar | ✅ Saldo 200.000 -> 150.000, transaksi `withdraw` pending tercatat |
| 7. Beli paket PIN salah | ✅ "PIN transaksi salah.", saldo tetap, tidak ada baris di `tb_investasi` |
| 8. Beli paket PIN benar | ✅ "Paket investasi berhasil dibeli!", saldo 500.000 -> 250.000, paket muncul di Portofolio |
| 9. Deposit + unggah bukti | ✅ Order `WLTH-...` dibuat, berkas masuk `C:\xampp\wealthly_private\bukti_transfer`. Bukti publik 404/403; dari admin `lihat_bukti.php` 200 `image/png` 228.308 byte (sama persis) |
| 10. Token dicabut lalu muat ulang | ✅ Diarahkan ke `/login`, sesi dihapus |
| 11. Logout | ✅ Kembali ke `/login`, `localStorage` kosong, token lama balas 401 |
| 12. Ubah password | ✅ "Password berhasil diubah!", password lama ditolak, password baru bisa login |
| 13. Ubah rekening | ✅ "Data Rekening berhasil diperbarui!", rekening baru (BRI / 8899001122 / Uji E2 Baru) tampil di layar Tarik Dana |
| 14. Buka di layar ponsel | ✅ Lebar 360 px di browser: tidak ada isi terpotong, `scrollWidth` = lebar layar. Belum dicoba di ponsel fisik |

Catatan kecil dari E2:
- Berkas bukti transfer disimpan di kolom `gambar`, bukan `bukti`. Admin sudah membaca keduanya, jadi tidak ada masalah di layar. Hanya nama kolomnya tidak sesuai isi.
- Tombol "Ya, Keluar" tidak bereaksi bila masih ada popup pesan lain di layar. Setelah popup ditutup, logout jalan normal.
- Saldo dipotong saat pengajuan tarik dana dibuat, bukan saat admin menyetujui. Perilaku ini sudah ada sebelumnya, bukan dari pekerjaan ini.

## Daftar uji manual (E2)

Backend PHP dan MySQL harus hidup. Isi `.env` dengan `ADMIN_*` lebih dulu.

1. Daftar akun baru → berhasil, dapat kode referral.
2. Login dengan password salah 5 kali → percobaan ke-6 ditolak "Terlalu banyak percobaan".
3. Login benar → masuk dashboard.
4. Setel PIN di Keamanan & PIN → berhasil.
5. Tarik dana tanpa PIN atau PIN salah → ditolak dengan pesan jelas.
6. Tarik dana dengan PIN benar dan saldo cukup → berhasil.
7. Beli paket tanpa PIN atau PIN salah → ditolak.
8. Beli paket dengan PIN benar → saldo berkurang, paket muncul di portofolio.
9. Deposit → buat order, unggah bukti transfer, bukti terbuka dari panel admin saja.
10. Muat ulang halaman setelah 30 hari atau setelah token dicabut → diarahkan ke `/login`.
11. Logout → token tidak berlaku lagi; memakai token lama menghasilkan 401.
12. Ubah password → bisa login dengan password baru.
13. Ubah data rekening → tampil di layar tarik dana.
14. Buka dari ponsel → tidak ada elemen terpotong.

## Urutan kerja yang disarankan

```
A1 → A4 → B1 → B2 → B3 → B4 → E1
   → C1 (setelah backend siap) → D1..D7 → E2 → E3
```

Kelompok A aman dikerjakan lebih dulu karena kecil dan tidak mengubah alur.
D1 (pecah `page.tsx`) paling besar. Kerjakan paling akhir setelah B2, supaya helper sudah ada dan tidak perlu diubah dua kali.

## Di luar cakupan dokumen ini

- Backend PHP di `C:\xampp\htdocs\api_wealthly`. Selesai sampai Fase 1 di `roadmap.md`.
- Tinjauan hukum skema profit harian dan referral (`roadmap.md` butir 0.4).
- Cadangan folder `C:\xampp\wealthly_private\`.
