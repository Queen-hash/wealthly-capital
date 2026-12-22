'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check, Copy, Eye, EyeOff } from 'lucide-react';
import { API_BASE_URL } from '../apiConfig';
import Tombol from '../components/ui/Tombol';
import Merek from '../components/ui/Merek';
import { KolomIsian, PilihOpsi } from '../components/ui/KolomIsian';

interface FormPendaftaran {
  username: string;
  password: string;
  nama_lengkap: string;
  email: string;
  no_hp: string;
  refferal: string;
  nama_bank: string;
  nama_rekening: string;
  no_rekening: string;
}

type NamaKolom = keyof FormPendaftaran;

const PILIHAN_BANK = ['BCA', 'BNI', 'MANDIRI', 'BRI', 'DANA', 'GOPAY', 'OVO'];
const KOLOM_LANGKAH_1: NamaKolom[] = ['username', 'nama_lengkap', 'email', 'no_hp', 'password', 'refferal'];
const KOLOM_LANGKAH_2: NamaKolom[] = ['nama_bank', 'nama_rekening', 'no_rekening'];

// Samakan nomor telepon ke format 08... supaya mudah diperiksa dan disimpan.
function rapikanNomorHp(nilai: string): string {
  const digit = nilai.replace(/\D/g, '');
  if (digit.startsWith('62')) return `0${digit.slice(2)}`;
  if (digit.startsWith('8')) return `0${digit}`;
  return digit;
}

function rapikanForm(data: FormPendaftaran): FormPendaftaran {
  return {
    ...data,
    username: data.username.trim(),
    nama_lengkap: data.nama_lengkap.trim(),
    email: data.email.trim(),
    no_hp: rapikanNomorHp(data.no_hp),
    refferal: data.refferal.trim(),
    nama_rekening: data.nama_rekening.trim(),
    no_rekening: data.no_rekening.trim(),
  };
}

function pesanGalatKolom(nama: NamaKolom, nilai: string): string | null {
  switch (nama) {
    case 'username': {
      if (!nilai) return 'Wajib diisi.';
      if (nilai.length < 3 || nilai.length > 20) return 'Username harus 3 sampai 20 karakter.';
      if (!/^[A-Za-z][A-Za-z0-9_.]*$/.test(nilai)) {
        return 'Username diawali huruf dan hanya boleh berisi huruf, angka, titik, atau garis bawah.';
      }
      return null;
    }
    case 'nama_lengkap': {
      if (!nilai) return 'Wajib diisi.';
      if (nilai.length < 3 || nilai.length > 80) return 'Nama lengkap harus 3 sampai 80 karakter.';
      if (!/^[A-Za-z\u00C0-\u00FF][A-Za-z\u00C0-\u00FF .'-]*$/.test(nilai)) {
        return 'Nama lengkap hanya boleh berisi huruf, spasi, titik, apostrof, atau tanda hubung.';
      }
      return null;
    }
    case 'email': {
      if (!nilai) return 'Wajib diisi.';
      if (nilai.length > 254) return 'Email maksimal 254 karakter.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(nilai)) {
        return 'Masukkan alamat email yang valid, contoh: nama@email.com.';
      }
      return null;
    }
    case 'no_hp': {
      if (!nilai) return 'Wajib diisi.';
      if (!/^08\d{8,13}$/.test(nilai)) {
        return 'Nomor telepon harus diawali 08 dan berisi 10 sampai 15 angka.';
      }
      return null;
    }
    case 'password': {
      if (!nilai) return 'Wajib diisi.';
      if (nilai.length < 8) return 'Password minimal 8 karakter.';
      if (nilai.length > 72) return 'Password maksimal 72 karakter.';
      if (!/[A-Za-z]/.test(nilai) || !/\d/.test(nilai)) {
        return 'Password harus mengandung huruf dan angka.';
      }
      return null;
    }
    case 'refferal': {
      if (!nilai) return null;
      if (!/^[A-Za-z0-9]{4,20}$/.test(nilai)) {
        return 'Kode referral 4 sampai 20 karakter dan hanya boleh berisi huruf atau angka.';
      }
      return null;
    }
    case 'nama_bank': {
      if (!nilai) return 'Pilih bank atau e-wallet.';
      if (!PILIHAN_BANK.includes(nilai)) return 'Pilih bank atau e-wallet dari daftar.';
      return null;
    }
    case 'nama_rekening': {
      if (!nilai) return 'Wajib diisi.';
      if (nilai.length < 3 || nilai.length > 80) return 'Nama pemilik rekening harus 3 sampai 80 karakter.';
      if (!/^[A-Za-z\u00C0-\u00FF][A-Za-z\u00C0-\u00FF .'-]*$/.test(nilai)) {
        return 'Nama pemilik rekening hanya boleh berisi huruf, spasi, titik, apostrof, atau tanda hubung.';
      }
      return null;
    }
    case 'no_rekening': {
      if (!nilai) return 'Wajib diisi.';
      if (!/^\d{6,16}$/.test(nilai)) return 'Nomor rekening harus 6 sampai 16 angka.';
      return null;
    }
    default:
      return null;
  }
}

function periksaForm(kolom: NamaKolom[], data: FormPendaftaran): Record<string, string> {
  const salah: Record<string, string> = {};
  for (const nama of kolom) {
    const pesan = pesanGalatKolom(nama, data[nama]);
    if (pesan) salah[nama] = pesan;
  }
  return salah;
}

function fokusKolom(nama: string) {
  requestAnimationFrame(() => {
    document.querySelector<HTMLElement>(`[name="${nama}"]`)?.focus();
  });
}

export default function Register() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormPendaftaran>({
    username: '',
    password: '',
    nama_lengkap: '',
    email: '',
    no_hp: '',
    refferal: '',
    nama_bank: '',
    nama_rekening: '',
    no_rekening: ''
  });

  const [galat, setGalat] = useState<string | null>(null);
  // Galat per kolom: pesannya menempel di kolom yang salah, bukan di bawah semua kolom.
  const [galatKolom, setGalatKolom] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [kodeReferral, setKodeReferral] = useState<string | null>(null);
  const [tersalin, setTersalin] = useState(false);
  const [lihatSandi, setLihatSandi] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Kolom angka hanya menerima digit; huruf dan simbol langsung dibuang.
    const nilai = name === 'no_hp' || name === 'no_rekening' ? value.replace(/\D/g, '') : value;

    setFormData({
      ...formData,
      [name]: nilai
    });
    if (galat) setGalat(null);
    if (galatKolom[name]) {
      setGalatKolom((lama) => {
        const baru = { ...lama };
        delete baru[name];
        return baru;
      });
    }
  };

  const handleLanjutkan = (e: React.FormEvent) => {
    e.preventDefault();
    setGalat(null);

    const dataRapi = rapikanForm(formData);
    const salah = periksaForm(KOLOM_LANGKAH_1, dataRapi);
    setGalatKolom(salah);
    const salahPertama = KOLOM_LANGKAH_1.find((nama) => salah[nama]);
    if (salahPertama) {
      setGalat('Periksa kembali data yang ditandai.');
      fokusKolom(salahPertama);
      return;
    }

    setFormData(dataRapi);
    setStep(2);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setGalat(null);

    const dataRapi = rapikanForm(formData);
    const salah = periksaForm(KOLOM_LANGKAH_2, dataRapi);
    setGalatKolom(salah);
    const salahPertama = KOLOM_LANGKAH_2.find((nama) => salah[nama]);
    if (salahPertama) {
      setGalat('Periksa kembali data rekening yang ditandai.');
      fokusKolom(salahPertama);
      return;
    }

    setFormData(dataRapi);
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/register.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataRapi)
      });

      const textRes = await res.text();
      let data;
      try {
        data = JSON.parse(textRes);
      } catch {
        setGalat('Terjadi kesalahan pada server. Coba lagi sebentar.');
        setIsLoading(false);
        return;
      }

      if (data.status === 'success') {
        setKodeReferral(data.extplayer);

        setTimeout(() => {
          router.push('/login');
        }, 3000);
      } else {
        setGalat(data.pesan || 'Pendaftaran gagal. Periksa kembali data Anda.');
      }
    } catch {
      setGalat('Tidak bisa terhubung ke server. Periksa koneksi Anda.');
    }

    setIsLoading(false);
  };

  const salinKode = async () => {
    if (!kodeReferral) return;
    try {
      await navigator.clipboard.writeText(kodeReferral);
      setTersalin(true);
      setTimeout(() => setTersalin(false), 2000);
    } catch {
      // Penyimpanan papan klip bisa diblokir browser.
      setTersalin(false);
    }
  };

  return (
    <main className="latar-dalam masuk-dari-kanan min-h-screen bg-ink text-fg">
      {/* Ponsel: satu kolom. Desktop: panel kiri untuk merek dan judul, kanan untuk formulir. */}
      <div className="mx-auto flex min-h-screen w-full max-w-[1040px] flex-col px-6 pb-9 pt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-center lg:gap-20 lg:px-10 lg:py-16">
        <div className="mx-auto w-full max-w-[440px]">
          <div className="flex items-center justify-between lg:justify-start lg:gap-5">
            <Link
              href="/login"
              aria-label="Kembali ke halaman masuk"
              className="grid h-11 w-11 place-items-center rounded-lg border border-line-strong text-fg-muted transition-colors hover:border-gold/60 hover:text-fg"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Merek kecil />
          </div>

          {kodeReferral ? (
            <div className="mt-14 lg:mt-16">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-gold/40 bg-gold/10">
                <Check className="h-5 w-5 text-gold" aria-hidden="true" />
              </div>

              <h1 className="mt-6 font-display text-[32px] leading-[1.12] text-fg lg:text-[42px]">
                Pendaftaran berhasil.
              </h1>
              <p className="mt-3 max-w-[32ch] text-[14px] leading-relaxed text-fg-muted">
                Simpan kode referral ini. Bagikan ke teman supaya Anda mendapat bonus jaringan.
              </p>
            </div>
          ) : (
            <div className="mt-11 lg:mt-16">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-1 w-8 rounded-full bg-gold" />
                <span className={`h-1 w-8 rounded-full transition-colors ${step === 2 ? 'bg-gold' : 'bg-line'}`} />
              </div>
              <p className="mt-3 text-[11.5px] font-medium text-fg-muted">Langkah {step} dari 2</p>

              <h1 className="mt-3 font-display text-[32px] leading-[1.12] text-fg lg:text-[42px]">
                {step === 1 ? 'Buat akun' : 'Rekening'}
                {step === 2 && <span className="text-gold"> penarikan.</span>}
              </h1>
              <p className="mt-2.5 max-w-[32ch] text-[13.5px] leading-relaxed text-fg-muted lg:text-[14.5px]">
                {step === 1
                  ? 'Isi data diri Anda. Semua kolom wajib diisi.'
                  : 'Rekening ini menjadi tujuan pencairan dana Anda.'}
              </p>
            </div>
          )}
        </div>

        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col lg:flex-none">
          {kodeReferral ? (
            <div className="mt-14 lg:mt-0">
              <div className="rounded-2xl border border-line bg-surface p-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-fg-muted">Kode referral</p>
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <p className="font-mono text-[20px] font-semibold tracking-[0.14em] text-gold">{kodeReferral}</p>
                  <button
                    type="button"
                    onClick={salinKode}
                    aria-label="Salin kode referral"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line-strong text-fg-muted transition-colors hover:border-gold/60 hover:text-gold"
                  >
                    {tersalin ? (
                      <Check className="h-4 w-4 text-gold" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {tersalin && <p className="mt-2 text-[12px] text-gold">Kode tersalin.</p>}
              </div>

              <Tombol penuh variasi="kedua" className="mt-8" onClick={() => router.push('/login')}>
                Masuk sekarang
              </Tombol>
              <p className="mt-4 text-center text-[12px] text-fg-muted">Mengalihkan ke halaman masuk…</p>
            </div>
          ) : (
            <>
              {step === 1 && (
                <form onSubmit={handleLanjutkan} noValidate className="mt-8 space-y-4 lg:mt-0">
                  <KolomIsian
                    label="Username"
                    name="username"
                    autoComplete="username"
                    placeholder="Pilih username"
                    required
                    maxLength={20}
                    value={formData.username}
                    onChange={handleChange}
                    galat={galatKolom.username}
                  />
                  <KolomIsian
                    label="Nama lengkap"
                    name="nama_lengkap"
                    autoComplete="name"
                    placeholder="Sesuai kartu identitas"
                    required
                    maxLength={80}
                    value={formData.nama_lengkap}
                    onChange={handleChange}
                    galat={galatKolom.nama_lengkap}
                  />
                  <KolomIsian
                    label="Email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="nama@email.com"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={handleChange}
                    galat={galatKolom.email}
                  />
                  <KolomIsian
                    label="Nomor telepon"
                    name="no_hp"
                    type="tel"
                    autoComplete="tel"
                    inputMode="numeric"
                    placeholder="08xxxxxxxxxx"
                    required
                    value={formData.no_hp}
                    onChange={handleChange}
                    galat={galatKolom.no_hp}
                  />
                  <KolomIsian
                    label="Password"
                    name="password"
                    type={lihatSandi ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Buat password"
                    required
                    maxLength={72}
                    value={formData.password}
                    onChange={handleChange}
                    galat={galatKolom.password}
                    aksi={
                      <button
                        type="button"
                        onClick={() => setLihatSandi(!lihatSandi)}
                        aria-label={lihatSandi ? 'Sembunyikan password' : 'Tampilkan password'}
                        aria-pressed={lihatSandi}
                        className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-fg-muted transition-colors hover:text-fg"
                      >
                        {lihatSandi ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    }
                  />
                  <KolomIsian
                    label="Kode referral"
                    petunjuk="Opsional"
                    name="refferal"
                    placeholder="Contoh: WLT12345"
                    maxLength={20}
                    value={formData.refferal}
                    onChange={handleChange}
                  />

                  {galat && (
                    <p
                      role="alert"
                      className="rounded-xl border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-[13px] leading-relaxed text-danger"
                    >
                      {galat}
                    </p>
                  )}

                  <Tombol type="submit" penuh className="mt-2">
                    Lanjutkan
                  </Tombol>
                </form>
              )}

              {/* noValidate: pesan galat per kolom di bawah ini yang dipakai, bukan popup bawaan browser. */}
              {step === 2 && (
                <form onSubmit={handleRegister} noValidate className="mt-8 space-y-4 lg:mt-0">
                  <PilihOpsi
                    label="Bank atau e-wallet"
                    name="nama_bank"
                    required
                    value={formData.nama_bank}
                    onChange={handleChange}
                    galat={galatKolom.nama_bank}
                  >
                    <option value="" disabled>
                      Pilih bank atau e-wallet
                    </option>
                    <option value="BCA">Bank BCA</option>
                    <option value="BNI">Bank BNI</option>
                    <option value="MANDIRI">Bank Mandiri</option>
                    <option value="BRI">Bank BRI</option>
                    <option value="DANA">DANA</option>
                    <option value="GOPAY">GoPay</option>
                    <option value="OVO">OVO</option>
                  </PilihOpsi>

                  <KolomIsian
                    label="Nama pemilik rekening"
                    name="nama_rekening"
                    placeholder="Sesuai rekening atau aplikasi"
                    required
                    maxLength={80}
                    value={formData.nama_rekening}
                    onChange={handleChange}
                    galat={galatKolom.nama_rekening}
                  />
                  <KolomIsian
                    label="Nomor rekening"
                    name="no_rekening"
                    inputMode="numeric"
                    placeholder="Nomor rekening atau nomor HP"
                    required
                    value={formData.no_rekening}
                    onChange={handleChange}
                    galat={galatKolom.no_rekening}
                  />

                  {galat && (
                    <p
                      role="alert"
                      className="rounded-xl border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-[13px] leading-relaxed text-danger"
                    >
                      {galat}
                    </p>
                  )}

                  <div className="mt-2 space-y-3">
                    <Tombol type="submit" penuh memuat={isLoading}>
                      {isLoading ? 'Memproses…' : 'Selesaikan pendaftaran'}
                    </Tombol>
                    <Tombol
                      type="button"
                      variasi="halus"
                      penuh
                      onClick={() => {
                        setGalatKolom({});
                        setGalat(null);
                        setStep(1);
                      }}
                    >
                      Kembali
                    </Tombol>
                  </div>
                </form>
              )}

              <p className="mt-auto pt-10 text-center text-[12.5px] text-fg-muted">
                Sudah punya akun?{' '}
                <Link href="/login" className="font-semibold text-gold hover:underline">
                  Masuk
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
