import { useEffect, useRef, useState } from 'react';
import { apiFetch } from '../../lib/apiClient';
import Ikon from '../ui/Ikon';
import { KolomIsian } from '../ui/KolomIsian';
import Tombol from '../ui/Tombol';

export interface SecurityFormState {
  oldPass: string;
  newPass: string;
  pin: string;
  passConfirm: string;
}

export interface ProfileFormState {
  username: string;
  email: string;
  no_hp: string;
}

export interface UserProfileData {
  id?: string;
  username?: string;
  email?: string;
  no_hp?: string;
  [key: string]: unknown;
}

interface ProfileModalProps {
  activeModal: string | null;
  setActiveModal: (val: string | null) => void;
  userData: UserProfileData | null;
  setPopupMsg: (msg: string | null) => void;
  fetchFreshUserData: (idUser: string, authToken: string) => void;
}

const KUNCI_NOTIF_PUSH = 'notif_push_wealthly';
const KUNCI_NOTIF_EMAIL = 'notif_email_wealthly';

// Kontak layanan dibaca dari environment. Bila kosong, layar menampilkan pesan jujur.
const KONTAK_WHATSAPP = String(process.env.NEXT_PUBLIC_CS_WHATSAPP || '').replace(/\D/g, '');
const KONTAK_EMAIL = String(process.env.NEXT_PUBLIC_CS_EMAIL || '').trim();

export default function ProfileModal(props: ProfileModalProps) {
  if (!props.activeModal) return null;
  return <DialogProfil key={props.activeModal} {...props} activeModal={props.activeModal} />;
}

function DialogProfil({
  activeModal, setActiveModal, userData,
  setPopupMsg, fetchFreshUserData
}: ProfileModalProps & { activeModal: string }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [menyimpan, setMenyimpan] = useState(false);
  const [securityForm, setSecurityForm] = useState<SecurityFormState>({ oldPass: '', newPass: '', pin: '', passConfirm: '' });
  const [profileForm, setProfileForm] = useState<ProfileFormState>({
    username: String(userData?.username || ''),
    email: String(userData?.email || ''),
    no_hp: String(userData?.no_hp || ''),
  });

  // Pilihan notifikasi dibaca dari penyimpanan browser sebagai nilai awal.
  const [notifPush, setNotifPush] = useState(() => {
    if (typeof window === 'undefined') return false;
    try { return localStorage.getItem(KUNCI_NOTIF_PUSH) === '1'; } catch { return false; }
  });
  const [notifEmail, setNotifEmail] = useState(() => {
    if (typeof window === 'undefined') return false;
    try { return localStorage.getItem(KUNCI_NOTIF_EMAIL) === '1'; } catch { return false; }
  });

  const ubahNotif = (jenis: 'push' | 'email', aktif: boolean) => {
    if (jenis === 'push') setNotifPush(aktif);
    else setNotifEmail(aktif);
    try {
      localStorage.setItem(jenis === 'push' ? KUNCI_NOTIF_PUSH : KUNCI_NOTIF_EMAIL, aktif ? '1' : '0');
    } catch {
      // Perubahan tetap berlaku selama halaman terbuka.
    }
  };

  const tutupModal = () => {
    setActiveModal(null);
    setMenyimpan(false);
    setSecurityForm({ oldPass: '', newPass: '', pin: '', passConfirm: '' });
  };

  // Escape menutup dialog, Tab berputar di dalam dialog, fokus kembali setelah ditutup.
  useEffect(() => {
    if (!activeModal) return;

    const sebelumnya = document.activeElement as HTMLElement | null;
    const gambar = requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const pertama = dialog.querySelector<HTMLElement>(
        'input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], button:not(:disabled)'
      );
      (pertama || dialog).focus();
    });

    const saatTekanTombol = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveModal(null);
        setSecurityForm({ oldPass: '', newPass: '', pin: '', passConfirm: '' });
        return;
      }
      if (e.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const dapatDifokus = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (dapatDifokus.length === 0) return;

      const awal = dapatDifokus[0];
      const akhir = dapatDifokus[dapatDifokus.length - 1];
      if (e.shiftKey && document.activeElement === awal) {
        e.preventDefault();
        akhir.focus();
      } else if (!e.shiftKey && document.activeElement === akhir) {
        e.preventDefault();
        awal.focus();
      }
    };

    document.addEventListener('keydown', saatTekanTombol);
    return () => {
      cancelAnimationFrame(gambar);
      document.removeEventListener('keydown', saatTekanTombol);
      sebelumnya?.focus?.();
    };
  }, [activeModal, setActiveModal, setSecurityForm]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-modal-profil"
        tabIndex={-1}
        className="relative w-full max-w-sm rounded-2xl border border-line bg-surface p-6 text-fg shadow-2xl"
      >
        <button
          type="button"
          onClick={tutupModal}
          aria-label="Tutup dialog"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-lg text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
        >
          <Ikon nama="x" className="h-5 w-5" />
        </button>

        <h3 id="judul-modal-profil" className="mb-4 pr-10 font-display text-[22px] leading-tight text-fg">
          {activeModal === 'change_pin' ? 'Atur PIN Transaksi' :
           activeModal === 'change_password' ? 'Ubah Kata Sandi' :
           activeModal === 'personal_info' ? 'Informasi Pribadi' :
           activeModal === 'notifications' ? 'Pengaturan Notifikasi' :
           activeModal === 'help_center' ? 'Pusat Bantuan' :
           activeModal === 'terms' ? 'Syarat & Ketentuan' :
           activeModal === 'privacy' ? 'Kebijakan Privasi' : activeModal}
        </h3>

        {activeModal === 'change_password' && (
          <div className="mb-6 flex flex-col gap-4">
            <KolomIsian
              label="Kata sandi lama"
              type="password"
              autoComplete="current-password"
              placeholder="Masukkan kata sandi lama"
              value={securityForm.oldPass}
              onChange={(e) => setSecurityForm({ ...securityForm, oldPass: e.target.value })}
            />
            <KolomIsian
              label="Kata sandi baru"
              type="password"
              autoComplete="new-password"
              placeholder="Masukkan kata sandi baru"
              value={securityForm.newPass}
              onChange={(e) => setSecurityForm({ ...securityForm, newPass: e.target.value })}
            />
          </div>
        )}

        {activeModal === 'personal_info' && (
          <div className="mb-2 flex flex-col gap-4">
            <KolomIsian
              label="Username"
              type="text"
              autoComplete="username"
              placeholder="Username"
              value={profileForm.username}
              onChange={(e) => setProfileForm({ ...profileForm, username: e.target.value })}
            />
            <KolomIsian
              label="Alamat email"
              type="email"
              autoComplete="email"
              placeholder="Alamat email"
              value={profileForm.email}
              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
            />
            <KolomIsian
              label="Nomor WhatsApp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Nomor WhatsApp"
              value={profileForm.no_hp}
              onChange={(e) => setProfileForm({ ...profileForm, no_hp: e.target.value })}
            />

            <Tombol
              type="button"
              penuh
              memuat={menyimpan}
              className="mt-2"
              onClick={async () => {
                if (!userData?.id || menyimpan) return;
                setMenyimpan(true);
                try {
                  const data = await apiFetch('/update_profile.php', {
                    token: String(userData?.auth_token || ''),
                    body: {
                      id_user: userData.id,
                      auth_token: userData?.auth_token,
                      ...profileForm
                    }
                  });
                  if (data.status === 'success') {
                    setPopupMsg(data.pesan);
                    fetchFreshUserData(String(userData.id), String(userData?.auth_token || ''));
                    setActiveModal(null);
                  } else {
                    setPopupMsg(data.pesan || 'Profil gagal disimpan.');
                  }
                } catch {
                  setPopupMsg('Profil gagal diperbarui. Periksa koneksi Anda.');
                } finally {
                  setMenyimpan(false);
                }
              }}
            >
              Simpan profil
            </Tombol>
          </div>
        )}

        {activeModal === 'notifications' && (
          <div className="mb-4 flex flex-col gap-2">
            <button
              type="button"
              role="switch"
              aria-checked={notifPush}
              onClick={() => ubahNotif('push', !notifPush)}
              className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left"
            >
              <span className="text-sm font-medium text-fg">Notifikasi aplikasi</span>
              <span
                aria-hidden="true"
                className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${notifPush ? 'justify-end bg-gold' : 'justify-start bg-line-strong'}`}
              >
                <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
              </span>
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={notifEmail}
              onClick={() => ubahNotif('email', !notifEmail)}
              className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left"
            >
              <span className="text-sm font-medium text-fg">Email promosi</span>
              <span
                aria-hidden="true"
                className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${notifEmail ? 'justify-end bg-gold' : 'justify-start bg-line-strong'}`}
              >
                <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
              </span>
            </button>
            <p className="mt-2 text-center text-xs text-fg-muted">Pilihan notifikasi disimpan di perangkat ini.</p>
          </div>
        )}

        {activeModal === 'help_center' && (
          <div className="mb-2 flex flex-col gap-3">
            {KONTAK_WHATSAPP && (
              <a
                href={`https://wa.me/${KONTAK_WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 transition-colors hover:bg-surface-2"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                  <Ikon nama="whatsapp-logo" className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-fg">WhatsApp layanan pelanggan</span>
                  <span className="mt-0.5 block break-all text-xs text-fg-muted">+{KONTAK_WHATSAPP}</span>
                </span>
              </a>
            )}
            {KONTAK_EMAIL && (
              <a
                href={`mailto:${KONTAK_EMAIL}`}
                className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 transition-colors hover:bg-surface-2"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                  <Ikon nama="envelope-simple" className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-fg">Email layanan pelanggan</span>
                  <span className="mt-0.5 block break-all text-xs text-fg-muted">{KONTAK_EMAIL}</span>
                </span>
              </a>
            )}
            {!KONTAK_WHATSAPP && !KONTAK_EMAIL && (
              <div className="rounded-xl border border-line bg-surface-2 p-4">
                <p className="text-sm font-medium text-fg">Kontak layanan pelanggan belum tersedia.</p>
                <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                  Admin belum mengatur nomor WhatsApp atau alamat email dukungan.
                </p>
              </div>
            )}
          </div>
        )}

        {activeModal === 'terms' && (
          <div className="mb-2 max-h-60 space-y-3 overflow-y-auto rounded-xl border border-line bg-surface-2 p-4 text-xs leading-relaxed text-fg-muted">
            <p className="font-semibold text-fg">1. Ketentuan Layanan</p>
            <p>Dengan menggunakan aplikasi Wealthly Capital, Anda menyetujui bahwa semua risiko investasi ditanggung sepenuhnya oleh pengguna.</p>
            <p className="font-semibold text-fg">2. Penarikan Dana</p>
            <p>Proses penarikan dana membutuhkan waktu penyelesaian maksimal 1x24 jam pada hari kerja operasional.</p>
            <p className="font-semibold text-fg">3. Keamanan Akun</p>
            <p>Pengguna wajib menjaga kerahasiaan kata sandi dan PIN transaksi. Kami tidak bertanggung jawab atas kerugian finansial akibat kelalaian dalam menjaga akses akun.</p>
          </div>
        )}

        {activeModal === 'privacy' && (
          <div className="mb-2 max-h-[60vh] space-y-3 overflow-y-auto rounded-xl border border-line bg-surface-2 p-4 text-xs leading-relaxed text-fg-muted">
            <p className="font-semibold text-fg">1. Data yang kami simpan</p>
            <p>
              Kami menyimpan data yang Anda isi saat mendaftar dan memakai aplikasi: username, alamat email,
              nomor WhatsApp, data rekening atau e-wallet, serta riwayat transaksi seperti deposit, penarikan,
              dan pembelian paket investasi. Bukti transfer yang Anda unggah saat deposit juga kami simpan
              untuk pemeriksaan transaksi.
            </p>
            <p className="font-semibold text-fg">2. Penggunaan data</p>
            <p>
              Kami memakai data tersebut untuk memproses deposit dan penarikan, mengelola akun dan level
              keanggotaan, menghitung jaringan referral, dan mengirim notifikasi terkait transaksi Anda.
            </p>
            <p className="font-semibold text-fg">3. Keamanan data</p>
            <p>
              Kata sandi dan PIN transaksi disimpan dalam bentuk hash, bukan teks biasa. Anda wajib menjaga
              kerahasiaan kata sandi dan PIN Anda.
            </p>
            <p className="font-semibold text-fg">4. Berbagi data</p>
            <p>
              Kami tidak menjual data pribadi Anda. Data hanya dipakai untuk menjalankan layanan di aplikasi
              ini.
            </p>
            <p className="font-semibold text-fg">5. Hak Anda</p>
            <p>
              Anda dapat melihat dan mengubah username, email, dan nomor WhatsApp di menu Pengaturan Akun,
              lalu Informasi Pribadi. Data rekening dapat diubah di menu Rekening Bank. Untuk permintaan
              lain terkait data Anda, hubungi layanan pelanggan melalui menu Pusat Bantuan.
            </p>
            <p className="font-semibold text-fg">6. Perubahan kebijakan</p>
            <p>
              Kebijakan ini dapat berubah jika cara pengelolaan data berubah. Versi terbaru selalu
              ditampilkan di halaman ini.
            </p>
          </div>
        )}

        {activeModal === 'change_pin' && (
          <div className="mb-6 flex flex-col gap-4">
            <p className="text-center text-xs leading-relaxed text-fg-muted">Masukkan kata sandi akun Anda untuk konfirmasi keamanan, lalu buat PIN 6 angka baru.</p>
            <KolomIsian
              label="Kata sandi akun"
              type="password"
              autoComplete="current-password"
              placeholder="Masukkan kata sandi akun"
              value={securityForm.passConfirm}
              onChange={(e) => setSecurityForm({ ...securityForm, passConfirm: e.target.value })}
            />
            <KolomIsian
              label="PIN baru (6 angka)"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              maxLength={6}
              placeholder="000000"
              value={securityForm.pin}
              onChange={(e) => setSecurityForm({ ...securityForm, pin: e.target.value.replace(/\D/g, '') })}
              className="text-center text-lg font-bold tracking-[0.7em]"
            />
          </div>
        )}

        {(activeModal === 'change_pin' || activeModal === 'change_password') && (
          <Tombol
            type="button"
            penuh
            memuat={menyimpan}
            onClick={async () => {
              if (!userData?.id || menyimpan) return;
              const isPin = activeModal === 'change_pin';

              if (isPin) {
                if (securityForm.pin.length !== 6) { setPopupMsg('PIN harus 6 angka.'); return; }
                if (!securityForm.passConfirm) { setPopupMsg('Masukkan kata sandi akun untuk konfirmasi.'); return; }
              } else if (!securityForm.oldPass || !securityForm.newPass) {
                setPopupMsg('Kata sandi lama dan kata sandi baru wajib diisi.');
                return;
              }

              setMenyimpan(true);
              try {
                const data = await apiFetch('/update_security.php', {
                  token: String(userData?.auth_token || ''),
                  body: {
                    id_user: userData.id,
                    auth_token: userData?.auth_token,
                    tipe: isPin ? 'pin' : 'password',
                    ...(isPin
                      ? { new_pin: securityForm.pin, password_confirm: securityForm.passConfirm }
                      : { old_pass: securityForm.oldPass, new_pass: securityForm.newPass })
                  }
                });
                setPopupMsg(data.pesan || 'Pengaturan keamanan gagal disimpan.');
                if (data.status === 'success') {
                  setSecurityForm({ oldPass: '', newPass: '', pin: '', passConfirm: '' });
                  setActiveModal(null);
                }
              } catch {
                setPopupMsg('Tidak dapat terhubung ke server.');
              } finally {
                setMenyimpan(false);
              }
            }}
          >
            Simpan pengaturan keamanan
          </Tombol>
        )}
      </div>
    </div>
  );
}
