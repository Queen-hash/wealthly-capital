import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch, bacaToken } from '../../lib/apiClient';
import Tombol from '../ui/Tombol';
import Ikon from '../ui/Ikon';

interface LogoutModalProps {
  showLogoutConfirm: boolean;
  setShowLogoutConfirm: (show: boolean) => void;
  isDarkMode: boolean;
  borderColor: string;
  subText: string;
}

export default function LogoutModal({
  showLogoutConfirm, setShowLogoutConfirm
}: LogoutModalProps) {
  const router = useRouter();

  // Escape menutup dialog, sama seperti modal profil.
  useEffect(() => {
    if (!showLogoutConfirm) return;

    const saatTekanTombol = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowLogoutConfirm(false);
      }
    };

    document.addEventListener('keydown', saatTekanTombol);
    return () => document.removeEventListener('keydown', saatTekanTombol);
  }, [showLogoutConfirm, setShowLogoutConfirm]);

  if (!showLogoutConfirm) return null;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-keluar-akun"
        className="flex w-full max-w-xs flex-col items-center rounded-2xl border border-line bg-surface p-6 text-center text-fg shadow-2xl"
      >
        <div className="mb-4 grid h-14 w-14 place-items-center rounded-full border border-danger/35 bg-danger/10 text-danger">
          <Ikon nama="sign-out" className="h-7 w-7" />
        </div>

        <h3 id="judul-keluar-akun" className="font-display text-[24px] leading-tight text-fg">
          Keluar Akun?
        </h3>
        <p className="mb-6 mt-2 text-[12.5px] leading-relaxed text-fg-muted">
          Sesi Anda akan diakhiri dan Anda harus masuk kembali untuk membuka aplikasi.
        </p>

        <div className="flex w-full gap-3">
          <Tombol
            type="button"
            variasi="kedua"
            className="flex-1"
            onClick={() => setShowLogoutConfirm(false)}
          >
            Batal
          </Tombol>
          <Tombol
            type="button"
            variasi="bahaya"
            className="flex-1"
            onClick={async () => {
              // Cabut token di server dulu, supaya token lama tidak bisa dipakai lagi.
              const token = bacaToken();
              if (token) {
                try {
                  await apiFetch('/logout.php', { token, body: { auth_token: token } });
                } catch {
                  console.log('Gagal mencabut sesi di server');
                }
              }
              localStorage.removeItem('user_wealthly');
              router.replace('/login');
            }}
          >
            Ya, Keluar
          </Tombol>
        </div>
      </div>
    </div>
  );
}
