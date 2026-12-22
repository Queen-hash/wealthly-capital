'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { API_BASE_URL } from '../apiConfig';
import Tombol from '../components/ui/Tombol';
import Merek from '../components/ui/Merek';
import { KolomIsian } from '../components/ui/KolomIsian';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [lihatSandi, setLihatSandi] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [berhasil, setBerhasil] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (galat) setGalat(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
  
    setIsLoading(true);
    setGalat(null);

    try {
      const res = await fetch(`${API_BASE_URL}/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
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
        // Simpan data profil user ke penyimpanan browser (Local Storage)
        localStorage.setItem('user_wealthly', JSON.stringify(data.data));

        setBerhasil(true);
        setTimeout(() => {
          router.push('/');
        }, 900);
        return;
      }

      setGalat(data.pesan || 'Username atau password salah.');
    } catch {
      setGalat('Tidak bisa terhubung ke server. Periksa koneksi Anda.');
    }

    setIsLoading(false);
  };

  return (
    <main className="latar-dalam masuk-dari-kiri min-h-screen bg-ink text-fg">
      {/*
        Ponsel: satu kolom, urutan tetap seperti sebelumnya.
        Desktop: dua kolom, panel merek di kiri dan formulir di kanan.
      */}
      <div className="mx-auto flex min-h-screen w-full max-w-260 flex-col px-6 pb-9 pt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:items-center lg:gap-20 lg:px-10 lg:py-16">
        <div className="mx-auto w-full max-w-110 lg:max-w-105">
          <Merek />

          <div className="mt-14 lg:mt-16">
            <h1 className="font-display text-[34px] leading-[1.1] text-fg lg:text-[44px]">
              Selamat Datang
              <br />
              <span className="text-gold">Kembali</span>
            </h1>
            <p className="mt-3 max-w-[30ch] text-[14px] leading-relaxed text-fg-muted lg:text-[15px]">
              Kelola investasi, portofolio, dan penarikan dana dalam satu tempat.
            </p>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-110 flex-1 flex-col lg:flex-none">
          <form onSubmit={handleLogin} className="mt-9 space-y-4 lg:mt-0">
            <KolomIsian
              label="Username"
              name="username"
              autoComplete="username"
              placeholder="Masukkan username"
              required
              value={formData.username}
              onChange={handleChange}
              aria-describedby={galat ? 'galat-masuk' : undefined}
            />

            <KolomIsian
              label="Password"
              name="password"
              type={lihatSandi ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Masukkan password"
              required
              value={formData.password}
              onChange={handleChange}
              aria-describedby={galat ? 'galat-masuk' : undefined}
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

            {galat && (
              <p
                id="galat-masuk"
                role="alert"
                className="rounded-xl border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-[13px] leading-relaxed text-danger"
              >
                {galat}
              </p>
            )}

            <Tombol type="submit" penuh memuat={isLoading} className="mt-2">
              {berhasil ? 'Berhasil. Mengalihkan…' : isLoading ? 'Memeriksa…' : 'Masuk'}
            </Tombol>
          </form>

          <p className="mt-6 text-center text-[13px] text-fg-muted">
            Belum punya akun?{' '}
            <Link href="/register" className="font-semibold text-gold hover:underline">
              Daftar
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
