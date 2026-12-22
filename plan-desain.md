# Rencana Perombakan Tampilan (Premium)

Tujuan: Wealthly Capital terlihat premium dan legit, bukan seperti aplikasi latihan. Semua layar dirombak berurutan. Satu bagian selesai dan disetujui dulu, baru lanjut.

## Keputusan (dari Anda)

1. Warna tetap navy + emas, tapi diberi kedalaman supaya tidak datar.
2. Huruf disesuaikan dengan kesan investasi.
3. Fokus tampilan ponsel. Desktop melebar ditunda.
4. Teks boleh dirapikan bahasanya.

Yang dipakai sekarang:

- Warna tetap navy `#0F172A` dan emas `#D4AF7C`. Latar dibuat lebih dalam (`#070C16`) dan diberi dua lapis cahaya tipis, bukan warna rata.
- Huruf judul: **Instrument Serif** (serif tipis, kesan laporan keuangan). Huruf isi dan angka: **Geist**. Angka uang memakai lebar digit tetap.
- Garis pemisah tipis dan bayangan halus, bukan kotak tebal atau gradasi mencolok.

## Aturan kerja

1. Urutan tetap: Login & Daftar → Beranda → Invest → Portofolio → Jaringan → Profil.
2. Satu bagian selesai = kode beres, `tsc` dan `lint` lulus, dilihat di browser 360/768/1280 px, lalu saya lapor dan tunggu persetujuan Anda.
3. Bagian berikutnya tidak dimulai sebelum Anda bilang lanjut.
4. Yang tidak diubah: alur data, endpoint API, nama menu, dan isi teks penting (label tombol, judul, pesan). Teks boleh dirapikan ejaannya, bukan diganti artinya.
5. Tema gelap dan terang tetap ada dan tetap bisa dipilih.
6. Setiap bagian selesai, roadmap diperbarui. Commit hanya bila Anda minta.

## Fondasi desain (dikerjakan sekali di awal)

Sebelum layar pertama dirombak, saya siapkan dasar yang dipakai semua layar, supaya hasilnya konsisten.

- **Warna:** pertahankan navy + emas sebagai identitas, tapi dirapikan jadi token: `--ink` (latar gelap), `--surface` (kartu), `--line` (garis), `--gold` (aksen), `--muted` (teks kedua). Semua warna hardcode `#D4AF7C` dan `#0F172A` diganti token.
- **Tipografi:** satu skala ukuran (judul besar, judul, isi, label kecil). Tidak ada lagi `text-[10px]` dan ukuran campur aduk.
- **Bentuk:** satu skala radius (kecil, sedang, besar) dan satu gaya bayangan (halus, tipis, bukan bayangan tebal).
- **Ruang:** jarak antar blok memakai skala 4/8/12/16/24/32 px.
- **Komponen dasar:** Tombol (utama, kedua, bahaya), Kolom isian dengan label, Kartu, Lencana status, Angka besar (untuk saldo), dan Lembar bawah untuk popup. Semua di `app/components/ui/`.
- **Gerak:** satu durasi dan satu kurva untuk transisi. Tidak ada animasi berbeda-beda per layar.
- **`globals.css`:** latar `body` ikut tema (ini sekaligus menutup D5).

## Langkah per bagian

### Langkah 0 — Fondasi ✅
- Selesai. Token ada di `app/globals.css`. Komponen dasar di `app/components/ui/`: `Merek.tsx`, `Tombol.tsx`, `KolomIsian.tsx` (berisi `KolomIsian` dan `PilihOpsi`).
- `Merek.tsx` memakai berkas logo asli `public/dark_logo.png` (gambar W), bukan huruf buatan. Ukuran 52 px, versi kecil 42 px.
- File: `app/globals.css`, `app/layout.tsx`, komponen baru di `app/components/ui/`.
- Hasil: token warna, skala huruf, radius, bayangan, tombol dan kolom isian dasar.
- Ukuran: sedang. Risiko: rendah, belum ada layar yang berubah tampilan.
- Selesai bila: `tsc` dan `lint` lulus, halaman lama masih tampil sama.

### Langkah 1 — Login & Daftar ✅
- Selesai. Login: merek, judul serif, label di atas kolom, tombol lihat password, galat sebaris. Daftar: penunjuk langkah, galat sebaris, kartu kode referral dengan tombol salin.
- Tautan "Belum punya akun? Daftar" ada tepat di bawah tombol Masuk. Pindah form masuk <-> daftar diberi animasi geser halus (`.masuk-dari-kiri`, `.masuk-dari-kanan` di `globals.css`, 380 ms, mati bila pengguna minta kurangi gerak).
- Dua kolom di desktop (>= 1024 px): panel merek dan judul di kiri, formulir di kanan. Di bawah itu satu kolom dengan lebar dibatasi 440 px.
- Galat per kolom: tiap pesan punya `id` sendiri dan kolomnya menunjuk lewat `aria-describedby` plus `aria-invalid`. Form daftar memakai `noValidate`, jadi pesan per kolom yang muncul, bukan popup bawaan browser. Kolom yang salah tetap merah saat difokus (`.bidang-galat` di `globals.css`).
- Dilihat di 360, 390, 768, dan 1280 px. Login salah password, daftar berhasil, dan masuk berhasil sudah dicoba. Galat kosong di semua kolom dan penghapusan galat saat mengetik dicek di browser.
- File: `app/login/page.tsx`, `app/register/page.tsx`.
- Isi: susunan dua kolom di desktop (panel merek di kiri, formulir di kanan), satu kolom di ponsel. Label di atas kolom isian, bukan hanya placeholder. Tombol lihat password. Pesan galat menempel di kolomnya, bukan popup. Pendaftaran tetap dua langkah, dengan penunjuk langkah.
- Ukuran: sedang. Risiko: rendah. Tidak menyentuh API.
- Selesai bila: login berhasil, daftar berhasil, galat password salah tampil rapi, tampak baik di 360/768/1280 px.

### Langkah 2 — Beranda (dikerjakan, menunggu review)

Status: kode selesai dan dicek di browser. Menunggu persetujuan Anda.

Yang berubah:
- `app/screens/Beranda.tsx` (baru) memuat seluruh isi Beranda. `app/page.tsx` turun dari 1.273 ke 1.153 baris dan hanya memanggil `<Beranda />`.
- `app/components/BottomNav.tsx` ditulis ulang: token tema, `<nav aria-label>`, `aria-current`, penanda aktif berupa garis emas, ikon `aria-hidden`, tanpa `animate-pulse`.
- `app/page.tsx`: kelas `tema-terang` dipasang di pembungkus luar saat tema terang, supaya komponen baru ikut tema.
- `app/globals.css`: token `--color-gold-kuat` (emas untuk teks, lebih gelap di tema terang) dan `--color-gold-fg` (teks di atas tombol emas). `app/components/ui/Tombol.tsx` memakai `text-gold-fg`.
- Kontras dicek: emas teks di tema terang 5.9:1, teks di atas tombol emas 8.7:1, teks kedua 5.9:1 dan 6.7:1, hijau 5.5:1 dan 9.1:1, merah 5.7:1 dan 6.8:1.

Yang belum:
- Keadaan galat saat pengambilan data gagal belum ada tampilannya; baru keadaan kosong dan keadaan memuat. Perlu penanda galat di `page.tsx`.
- Angka bonus referral masih `formatRp(0)` seperti sebelumnya, karena API belum mengirim nilainya.


**File:** `app/page.tsx` (hanya bagian `case 'home'`, baris 238–373), `app/components/BottomNav.tsx`, berkas baru `app/screens/Beranda.tsx`.

**Isi sekarang (yang dipertahankan):** sapaan dan angka saldo `userData.saldo`, chip profit `totalProfitInvest`, tombol Deposit dan Tarik, dua kartu ringkas (jumlah kontrak aktif, bonus referral), daftar "Berjalan Saat Ini" dari `activeInvestments` (nama produk, profit terkumpul, hari berjalan, bilah progres), daftar "Aktivitas Terakhir" dari `historyData` (3 baris pertama).

**Rencana tampilan:**
1. **Kartu saldo jadi fokus.** Satu kartu besar dengan latar berlapis (`surface` + satu lapis cahaya emas tipis), label "Total Portofolio (Aktif)", angka saldo besar dengan lebar digit tetap, chip profit keseluruhan di bawahnya. Tidak ada garis tebal.
2. **Aksi Deposit dan Tarik.** Dua tombol bersebelahan memakai `Tombol`: Deposit = `utama`, Tarik = `kedua`. Ikon tetap (panah masuk/keluar), tinggi 48 px, label teks ikut tampil (bukan ikon saja).
3. **Dua kartu ringkas.** Ikon kecil, label, angka besar. Bonus referral tetap `formatRp(0)` sampai datanya tersedia dari API — tidak saya ubah angkanya.
4. **Berjalan Saat Ini.** Kartu dengan garis aksen emas tipis di kiri. Nama produk, profit terkumpul, hari `x/y`, dan bilah progres. Ada keadaan kosong yang mengajak ke Invest, seperti sekarang. Angka 0 tetap ditampilkan rapi.
5. **Aktivitas Terakhir.** Baris dengan ikon bulat (masuk = hijau, keluar = merah), judul, status dan `reference_id` dalam satu baris kecil, nominal rata kanan. Ukuran huruf naik dari `text-[10px]` ke 12 px. Ada keadaan kosong.
6. **Navigasi bawah.** Warna pindah ke token (`ink`, `line`, `gold`, `fg-muted`). Label 11 px, ikon 22 px, area sentuh minimal 44 px, `aria-current="page"` pada tab aktif, `aria-label` pada tiap tombol. Cahaya `animate-pulse` dibuang, diganti penanda aktif yang tenang.
7. **Aksesibilitas.** Bilah progres diberi `role="progressbar"` dengan `aria-valuenow`, `aria-valuemin`, `aria-valuemax`. Ikon dekoratif `aria-hidden`. Tombol kartu memakai `<button>` sungguhan, bukan `div` dengan `onClick`.

**Pemecahan file:** isi `case 'home'` dipindah ke `app/screens/Beranda.tsx` sebagai komponen dengan props `{ userData, activeInvestments, totalProfitInvest, historyData, formatRp, setActiveTab, tema }`. `page.tsx` hanya memanggil `<Beranda ... />`. Tidak ada perubahan pada cara data diambil.

**Yang tidak diubah:** nama menu, teks label tombol, alur pindah tab, endpoint, dan rumus angka.

- Ukuran: besar. Risiko: sedang (satu berkas 1.273 baris dipecah).
- Selesai bila: `tsc` dan `lint` lulus; saldo, tombol Deposit/Tarik, daftar paket aktif, dan aktivitas tampil sama angkanya seperti sekarang; tampak baik di 360, 768, dan 1280 px, tema gelap dan terang.

### Tambahan — Verifikasi pendaftaran (dipilih: C)

Pilihan Anda: **kode OTP lewat email atau WhatsApp** di akhir pendaftaran. Belum dikerjakan, dicatat dulu.

- **Letak:** Langkah 2 pendaftaran (data bank), tepat sebelum tombol "Selesaikan pendaftaran" ditekan. User memasukkan nomor OTP di layar yang sama, bukan pindah halaman.
- **Alur:** isi data bank → tekan "Kirim kode" → server membuat kode 6 angka, berlaku 5 menit, maksimal 5 percobaan → user mengetik kode → server memeriksa → akun dibuat.
- **Frontend:** satu kolom `KolomIsian` untuk kode, satu `Tombol` kedua "Kirim ulang" dengan jeda 60 detik, pesan galat memakai pola galat per kolom Langkah 1. Kode kedaluwarsa menampilkan pesan dan tombol kirim ulang.
- **Backend (perlu dikerjakan terpisah):** tambah tabel kode OTP (nomor tujuan, kode ter-hash, kedaluwarsa, jumlah percobaan), endpoint kirim dan periksa, lalu `register.php` hanya membuat akun setelah kode benar.
- **Layanan pengiriman:** perlu dipilih sebelum mulai — email (misalnya Resend) atau WhatsApp (misalnya Twilio atau penyedia lokal). Kunci API disimpan di `.env`, tidak di kode.
- **Batas:** OTP membuktikan nomor atau email benar milik pendaftar, tetapi tidak menahan pengiriman massal. Tetap perlu batas percobaan per IP di `register.php`.
- Ukuran: besar (frontend + backend). Risiko: sedang.
- Selesai bila: akun tidak terbentuk sebelum kode benar; kode kedaluwarsa ditolak; kirim ulang bekerja; daftar tanpa OTP ditolak server.

### Langkah 3 — Invest
- File: bagian `invest` dan `product_detail` di `app/page.tsx`, `app/screens/Invest.tsx`, `app/screens/DetailProduk.tsx`.
- Isi: kartu paket dengan angka penting (modal, profit harian, durasi) yang mudah dibandingkan, halaman detail dengan susunan bersih dan tombol aksi menempel di bawah.
- Ukuran: sedang. Risiko: sedang.
- Selesai bila: beli paket dengan PIN benar masih berhasil dan saldo berkurang.

### Langkah 4 — Portofolio
- File: bagian `portfolio` di `app/page.tsx`, `app/screens/Portofolio.tsx`.
- Isi: ringkasan saldo, modal terkunci, dan profit; daftar investasi berjalan dengan progres yang jelas; riwayat transaksi dengan status yang mudah dibaca.
- Ukuran: sedang. Risiko: rendah.
- Selesai bila: data investasi, progres hari, dan riwayat tampil benar.

### Langkah 5 — Jaringan
- File: bagian `jaringan` dan `referral` di `app/page.tsx`, `app/screens/Jaringan.tsx`.
- Isi: kartu kode referral dengan tombol salin yang jelas, ringkasan jumlah anggota dan bonus, daftar anggota dengan susunan tabel di desktop dan kartu di ponsel.
- Ukuran: sedang. Risiko: rendah.
- Selesai bila: kode referral tampil dan tombol salin bekerja.

### Langkah 6 — Profil
- File: bagian `profile`, `bank_accounts`, `security`, `settings` di `app/page.tsx`, `app/screens/Profil.tsx`, `app/components/modals/ProfileModal.tsx`.
- Isi: kepala profil dengan identitas, daftar menu bergaya baris (ikon, judul, keterangan, panah), halaman Rekening Bank, Keamanan & PIN, dan Pengaturan Akun dirapikan; sakelar tema jadi tombol yang bisa dipakai keyboard.
- Ukuran: besar. Risiko: sedang.
- Selesai bila: ubah profil, ubah rekening, ubah PIN, ubah password, dan logout masih jalan.

### Langkah 7 — Modal dan penutup
- File: `PaymentModal.tsx`, `InvestConfirmModal.tsx`, `AlertModal.tsx`, `LogoutModal.tsx`.
- Isi: semua popup memakai lembar bawah yang sama, tombol dan jarak seragam.
- Ukuran: kecil. Risiko: rendah.
- Selesai bila: deposit, unggah bukti, dan konfirmasi investasi masih jalan.

### Langkah 8 — Pemeriksaan akhir
- Uji lebar 360, 768, 1280 px di semua layar.
- Jalankan ulang daftar uji E2 (14 alur) sebagai pemeriksaan akhir.
- Sekaligus menutup D6 (aksesibilitas: `aria-label`, fokus, ukuran huruf).

## Yang saya butuh dari Anda sebelum mulai

1. **Palet.** Pertahankan navy + emas (dirapikan), atau ganti ke arah lain (misalnya hitam + emas, atau putih bersih + emas)?
2. **Huruf judul.** Tetap tanpa serif (Geist), atau pakai huruf berkait untuk judul supaya lebih berkelas?
3. **Layar desktop.** Sekarang aplikasi selalu berbentuk kolom ponsel di tengah layar (`max-w-md`). Untuk desktop, pilih: tetap begitu (fokus ponsel), atau melebar dengan navigasi samping?
4. **Teks.** Boleh saya rapikan ejaan dan nada kalimat (misalnya pesan "PHP Error boss!" jadi pesan yang sopan), atau teks harus sama persis?

Jawaban ini menentukan Langkah 0. Setelah itu saya kerjakan Langkah 1 dan berhenti untuk minta persetujuan.
