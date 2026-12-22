"use client";
/* eslint-disable @typescript-eslint/no-explicit-any, react-hooks/set-state-in-effect, @typescript-eslint/no-unused-vars, @next/next/no-img-element */

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  PieChart,
  Shield,
  Cpu, Server, Zap, Activity, ArrowRight
} from 'lucide-react';
// IMPORT KOMPONEN BARU DARI LANGKAH 1
import BottomNav from './components/BottomNav';
import { teksPencairan } from './lib/formatTanggal';
import { formatRp } from './lib/formatRupiah';
import Beranda from './screens/Beranda';
import Invest from './screens/Invest';
import DetailProduk from './screens/DetailProduk';
import Portofolio from './screens/Portofolio';
import Jaringan, { type DataJaringan } from './screens/Jaringan';
import Deposit from './screens/Deposit';
import Tarik from './screens/Tarik';
import AlertModal from './components/modals/AlertModal';
import LogoutModal from './components/modals/LogoutModal';
import ProfileModal from './components/modals/ProfileModal';
import LevelKeanggotaan from './screens/LevelKeanggotaan';
import RekeningBank from './screens/RekeningBank';
import { hitungKeanggotaan } from './lib/keanggotaan';
import PaymentModal from './components/modals/PaymentModal';
import InvestConfirmModal from './components/modals/InvestConfirmModal';
import NotifikasiPanel from './components/modals/NotifikasiPanel';
import { apiFetch } from './lib/apiClient';
import Tombol from './components/ui/Tombol';
import Ikon from './components/ui/Ikon';

// Kunci penyimpanan pilihan tema di browser. Nilainya hanya "gelap" atau "terang".
const KUNCI_TEMA = 'tema_wealthly';

function bacaTemaTersimpan(): boolean | null {
  try {
    const nilai = localStorage.getItem(KUNCI_TEMA);
    if (nilai === 'gelap') return true;
    if (nilai === 'terang') return false;
  } catch {
    // Penyimpanan browser bisa diblokir; pakai tema bawaan.
  }
  return null;
}

// Pasang atau lepas kelas tema di <html>. Kelas ini mengatur token warna halaman.
function terapkanKelasTema(gelap: boolean) {
  document.documentElement.classList.toggle('tema-terang', !gelap);
}

// Versi tampilan. Samakan dengan field version di package.json.
const VERSI_APLIKASI = '0.1.0';

// Batas jumlah baris yang disimpan di tampilan supaya daftar tetap ringan.
const BATAS_RIWAYAT = 50;

// Tab utama yang disimpan di URL supaya refresh tidak kembali ke Beranda.
const TAB_URL = new Set(['invest', 'portfolio', 'referral', 'profile', 'deposit', 'withdraw']);

function tabDariUrl(nilai: string | null): string {
  if (!nilai) return 'home';
  const tab = nilai.toLowerCase();
  if (tab === 'home' || TAB_URL.has(tab)) return tab;
  if (tab === 'jaringan') return 'referral';
  return 'home';
}

// Layar sementara memakai tab induknya di URL karena datanya tidak ikut tersimpan.
function tabUntukUrl(activeTab: string, asalRekening: string, asalKeamanan: string): string {
  if (TAB_URL.has(activeTab)) return activeTab;
  if (activeTab === 'jaringan') return 'referral';
  if (activeTab === 'product_detail') return 'invest';
  if (activeTab === 'bank_accounts') return asalRekening === 'withdraw' ? 'withdraw' : 'profile';
  if (activeTab === 'security') return asalKeamanan === 'withdraw' ? 'withdraw' : 'profile';
  if (activeTab === 'level_keanggotaan' || activeTab === 'settings') return 'profile';
  return '';
}

export default function InvestApp() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(() => tabDariUrl(searchParams.get('tab')));
  const [pembayaran, setPembayaran] = useState<{ referenceId: string; nominal: string; metode: string } | null>(null);
  const [popupMsg, setPopupMsg] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [jaringanData, setJaringanData] = useState<DataJaringan>({ level_1: [], level_2: [], level_3: [] });
  const [statusJaringan, setStatusJaringan] = useState<'memuat' | 'siap' | 'galat'>('memuat');
  const [historyData, setHistoryData] = useState<any[]>([]);
  const aktivitasDeposit = useMemo(
    () =>
      historyData.filter((trx) => {
        const jenis = String(trx.jenis || '').toLowerCase();
        const metode = String(trx.metode || '').toLowerCase();
        return jenis === 'deposit' || jenis === 'komisi' || jenis === 'profit' || metode.includes('profit');
      }),
    [historyData]
  );
  const aktivitasWithdraw = useMemo(
    () => historyData.filter((trx) => String(trx.jenis || '').toLowerCase() === 'withdraw'),
    [historyData]
  );
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [statusProfil, setStatusProfil] = useState<'memuat' | 'siap' | 'galat'>('memuat');

  const ubahTema = (gelap: boolean) => {
    setIsDarkMode(gelap);
    terapkanKelasTema(gelap);
    try {
      localStorage.setItem(KUNCI_TEMA, gelap ? 'gelap' : 'terang');
    } catch {
      // Gagal menyimpan tidak boleh menghentikan penggantian tema.
    }
  };

  useEffect(() => {
    const tersimpan = bacaTemaTersimpan();
    if (tersimpan !== null) {
      setIsDarkMode(tersimpan);
      terapkanKelasTema(tersimpan);
    }
  }, []);

  const [notifikasi, setNotifikasi] = useState<any[]>([]);
  const [statusNotif, setStatusNotif] = useState<'memuat' | 'siap' | 'galat'>('memuat');
  const [tabAktivitas, setTabAktivitas] = useState<'deposit' | 'withdraw'>('deposit');
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotif, setShowNotif] = useState(false);
  const [asalRekening, setAsalRekening] = useState<'profile' | 'withdraw'>('profile');
  const [asalKeamanan, setAsalKeamanan] = useState<'profile' | 'withdraw'>('profile');
  const [activeInvestments, setActiveInvestments] = useState<any[]>([]);
  const [statusInvestasi, setStatusInvestasi] = useState<'memuat' | 'siap' | 'galat'>('memuat');
  const [totalProfitInvest, setTotalProfitInvest] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedDetail, setSelectedDetail] = useState<any>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Pengendali untuk membatalkan permintaan yang masih berjalan.
  const katalogRef = useRef<AbortController | null>(null);
  const jaringanRef = useRef<AbortController | null>(null);
  const riwayatRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      katalogRef.current?.abort();
      jaringanRef.current?.abort();
      riwayatRef.current?.abort();
    };
  }, []);

  // Simpan tab aktif di URL supaya refresh membuka tab yang sama.
  useEffect(() => {
    const tabUrl = tabUntukUrl(activeTab, asalRekening, asalKeamanan);
    const url = new URL(window.location.href);
    if (tabUrl) url.searchParams.set('tab', tabUrl);
    else url.searchParams.delete('tab');
    const alamat = `${url.pathname}${url.search}${url.hash}`;
    const sekarang = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (sekarang !== alamat) {
      window.history.replaceState(null, '', alamat);
    }
  }, [activeTab, asalRekening, asalKeamanan]);

  const fetchInvestasi = useCallback(async (idUser: string, authToken: string) => {
    setStatusInvestasi('memuat');
    try {
      const data = await apiFetch('/get_investasi.php', {
        token: authToken,
        body: { id_user: idUser, auth_token: authToken }
      });
      if (data.status === 'success') {
        setActiveInvestments(data.data);
        setTotalProfitInvest(data.total_profit_terkumpul);
        setStatusInvestasi('siap');
      } else {
        setStatusInvestasi('galat');
      }
    } catch (error) {
      console.log("Gagal tarik data investasi", error);
      setStatusInvestasi('galat');
    }
  }, []);

  const fetchNotifikasi = useCallback(async (idUser: string, authToken: string) => {
    setStatusNotif('memuat');
    try {
      const data = await apiFetch('/get_notifikasi.php', {
        token: authToken,
        body: { id_user: idUser, auth_token: authToken }
      });
      if (data.status === 'success') {
        setNotifikasi(data.data);
        const belumDibaca = data.data.filter((notif: any) => notif.is_read == 0 || notif.is_read === undefined).length;
        setUnreadCount(belumDibaca);
        setStatusNotif('siap');
      } else {
        setStatusNotif('galat');
      }
    } catch (error) {
      console.log("Gagal tarik notif", error);
      setStatusNotif('galat');
    }
  }, []);

  const bukaNotif = async () => {
    setShowNotif(true);
    if (unreadCount > 0 && userData) {
      setUnreadCount(0);
      try {
        await apiFetch('/read_notif.php', {
          token: String(userData.auth_token || ''),
          body: { id_user: userData.id, auth_token: userData.auth_token }
        });
      } catch (e) {
        console.log("Gagal update status baca");
      }
    }
  };

  const tutupNotif = () => {
    setShowNotif(false);
    // Tanda sudah dibaca berlaku untuk tampilan berikutnya; server sudah diberi tahu saat panel dibuka.
    setNotifikasi((daftar) => daftar.map((notif) => ({ ...notif, is_read: 1 })));
  };

  const tandaiSemuaNotif = async () => {
    setNotifikasi((daftar) => daftar.map((notif) => ({ ...notif, is_read: 1 })));
    setUnreadCount(0);
    if (!userData) return;
    try {
      await apiFetch('/read_notif.php', {
        token: String(userData.auth_token || ''),
        body: { id_user: userData.id, auth_token: userData.auth_token }
      });
    } catch (e) {
      console.log("Gagal update status baca");
    }
  };

  const fetchFreshUserData = useCallback(async (idUser: string, authToken: string) => {
    setStatusProfil('memuat');
    try {
      const data = await apiFetch('/get_user.php', {
        token: authToken,
        body: { id_user: idUser, auth_token: authToken }
      });
      if (data.status === 'success') {
        // Preserve auth_token in localStorage since get_user response doesn't include it
        const updatedUser = { ...data.data, auth_token: authToken };
        setUserData(updatedUser);
        localStorage.setItem('user_wealthly', JSON.stringify(updatedUser));
        setStatusProfil('siap');
      } else {
        setStatusProfil('galat');
      }
    } catch (error) {
      console.log("Gagal tarik data user terbaru");
      setStatusProfil('galat');
    }
  }, []);

  const muatUlangProfil = useCallback(() => {
    try {
      const tersimpan = JSON.parse(localStorage.getItem('user_wealthly') || '{}');
      if (tersimpan?.id && tersimpan?.auth_token) {
        fetchFreshUserData(String(tersimpan.id), String(tersimpan.auth_token));
        return;
      }
    } catch {
      // Data sesi tidak terbaca; tampilkan galat.
    }
    setStatusProfil('galat');
  }, [fetchFreshUserData]);

  useEffect(() => {
    const localUser = localStorage.getItem('user_wealthly');
    
    if (localUser) {
      const parsedUser = JSON.parse(localUser);
      const token = parsedUser.auth_token || '';
      setUserData(parsedUser); 
      fetchFreshUserData(parsedUser.id, token); 
      fetchNotifikasi(parsedUser.id, token); 
      fetchInvestasi(parsedUser.id, token);
    } else {
      router.replace('/login');
    }
  }, [router, fetchFreshUserData, fetchNotifikasi, fetchInvestasi]);

  const fetchRiwayat = useCallback(async (idUser: string, authToken: string) => {
    riwayatRef.current?.abort();
    const ctrl = new AbortController();
    riwayatRef.current = ctrl;
    try {
      const data = await apiFetch('/riwayat.php', {
        token: authToken,
        body: { id_user: idUser, auth_token: authToken },
        signal: ctrl.signal,
      });
      if (ctrl.signal.aborted) return;
      if (data.status === 'success') {
        setHistoryData(Array.isArray(data.data) ? data.data.slice(0, BATAS_RIWAYAT) : []);
      } else {
        setHistoryData([]);
      }
    } catch (e) {
      if (ctrl.signal.aborted) return;
      console.error("Gagal tarik riwayat", e);
    }
  }, []);

  // Riwayat hanya dipakai di Profil dan Tarik Dana, jadi dimuat saat tab itu dibuka.
  useEffect(() => {
    if (
      (activeTab === 'profile' || activeTab === 'withdraw') &&
      userData?.id &&
      userData?.auth_token
    ) {
      fetchRiwayat(userData.id, userData.auth_token);
    }
  }, [activeTab, userData?.id, userData?.auth_token, fetchRiwayat]);

  const themeText = isDarkMode ? 'text-[#F7F7F5]' : 'text-slate-800';
  const cardBg = isDarkMode ? 'bg-slate-800/40' : 'bg-white shadow-sm';
  const borderColor = isDarkMode ? 'border-slate-700' : 'border-slate-200';
  const subText = isDarkMode ? 'text-slate-400' : 'text-slate-500';

  const [investmentProducts, setInvestmentProducts] = useState<any[]>([]);
  const [statusKatalog, setStatusKatalog] = useState<'memuat' | 'siap' | 'galat'>('memuat');

  const fetchKatalog = useCallback(async () => {
    katalogRef.current?.abort();
    const ctrl = new AbortController();
    katalogRef.current = ctrl;
    setStatusKatalog('memuat');
    try {
      const data = await apiFetch('/get_katalog.php', { method: 'GET', auth: true, signal: ctrl.signal });
      if (ctrl.signal.aborted) return;
      if (data.status === 'success') {
        const formatted = data.data.map((item: any) => {
          
          // KAMUS IKON DINAMIS (Bebas dari AI Slop rotasi acak)
          // Membaca nama ikon langsung dari database MySQL
          let IconComp = Cpu; // Ikon default
          
          if (item.ikon === 'Server') IconComp = Server;
          else if (item.ikon === 'Zap') IconComp = Zap;
          else if (item.ikon === 'PieChart') IconComp = PieChart;
          else if (item.ikon === 'Activity') IconComp = Activity;
          else if (item.ikon === 'Shield') IconComp = Shield;

          return {
            id: item.id,
            title: item.nama_paket,
            desc: item.sub_judul,
            // Render ikon secara dinamis sesuai database
            icon: <IconComp className="w-6 h-6 text-[#D4AF7C]" />,
            minInvest: parseInt(item.harga),
            dailyProfit: parseInt(item.profit_harian),
            duration: parseInt(item.durasi_hari),
            // Jenis durasi dipakai tab katalog: harian, mingguan, atau bulanan.
            tipeDurasi: item.tipe_durasi || 'harian',
            about: item.deskripsi, 
            howItWorks: item.cara_kerja,
            sudahDibeli: Boolean(item.sudah_dibeli)
          };
        });
        setInvestmentProducts(formatted);
        setStatusKatalog('siap');
      } else {
        setStatusKatalog('galat');
      }
    } catch (e) {
      if (ctrl.signal.aborted) return;
      console.error("Gagal tarik data investasi:", e);
      setStatusKatalog('galat');
    }
  }, []);

  // Katalog hanya dimuat saat tab Invest dibuka; pindah ke tab ini memuat ulang
  // supaya tanda "Sudah dibeli" terbarui.
  useEffect(() => {
    if (activeTab === 'invest') fetchKatalog();
  }, [activeTab, fetchKatalog]);

  const fetchJaringan = useCallback(async (authToken: string) => {
    jaringanRef.current?.abort();
    const ctrl = new AbortController();
    jaringanRef.current = ctrl;
    setStatusJaringan('memuat');
    try {
      const data = await apiFetch('/get_jaringan.php', {
        token: authToken,
        body: { auth_token: authToken },
        signal: ctrl.signal,
      });
      if (ctrl.signal.aborted) return;
      if (data.status === 'success') {
        setJaringanData({
          level_1: Array.isArray(data.data?.level_1) ? data.data.level_1 : [],
          level_2: Array.isArray(data.data?.level_2) ? data.data.level_2 : [],
          level_3: Array.isArray(data.data?.level_3) ? data.data.level_3 : [],
        });
        setStatusJaringan('siap');
      } else {
        setStatusJaringan('galat');
      }
    } catch (e) {
      if (ctrl.signal.aborted) return;
      console.error("Gagal tarik data jaringan");
      setStatusJaringan('galat');
    }
  }, []);

  // Jaringan hanya dimuat saat tab Jaringan dibuka (dan dimuat ulang saat dibuka lagi).
  useEffect(() => {
    if ((activeTab === 'referral' || activeTab === 'jaringan') && userData?.auth_token) {
      fetchJaringan(userData.auth_token);
    }
  }, [activeTab, userData?.auth_token, fetchJaringan]);

  const kembaliHome = useCallback(() => setActiveTab('home'), []);
  const kembaliKeInvest = useCallback(() => setActiveTab('invest'), []);
  const kembaliKeProfil = useCallback(() => setActiveTab('profile'), []);
  const bukaDeposit = useCallback(() => setActiveTab('deposit'), []);
  const bukaRekeningDariTarik = useCallback(() => {
    setAsalRekening('withdraw');
    setActiveTab('bank_accounts');
  }, []);
  const bukaKeamananDariTarik = useCallback(() => {
    setAsalKeamanan('withdraw');
    setActiveTab('security');
  }, []);
  const terimaPembayaran = useCallback(
    (data: { referenceId: string; nominal: string; metode: string }) => setPembayaran(data),
    []
  );
  const pilihDetailProduk = useCallback((produk: any) => {
    setSelectedDetail(produk);
    setActiveTab('product_detail');
  }, []);
  const beliDetailProduk = useCallback(() => setSelectedProduct(selectedDetail), [selectedDetail]);
  const setelahTarikSukses = useCallback(
    (pesan: string) => {
      setPopupMsg(pesan);
      if (userData?.id) {
        fetchFreshUserData(String(userData.id), String(userData?.auth_token || ''));
        fetchRiwayat(String(userData.id), String(userData?.auth_token || ''));
      }
      setActiveTab('portfolio');
    },
    [userData, fetchFreshUserData, fetchRiwayat]
  );
  const muatUlangInvestasi = useCallback(() => {
    if (userData?.id && userData?.auth_token) {
      fetchInvestasi(userData.id, userData.auth_token);
    }
  }, [userData, fetchInvestasi]);
  const muatUlangJaringan = useCallback(() => {
    if (userData?.auth_token) fetchJaringan(userData.auth_token);
  }, [userData, fetchJaringan]);
  const kembaliDariRekening = useCallback(
    () => setActiveTab(asalRekening === 'withdraw' ? 'withdraw' : 'profile'),
    [asalRekening]
  );
  const setelahRekeningTersimpan = useCallback(() => {
    if (userData?.id) {
      fetchFreshUserData(String(userData.id), String(userData?.auth_token || ''));
    }
  }, [userData, fetchFreshUserData]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Beranda
            userData={userData}
            activeInvestments={activeInvestments}
            totalProfitInvest={totalProfitInvest}
            formatRp={formatRp}
            setActiveTab={setActiveTab}
          />
        );


      case 'deposit':
        return (
          <Deposit
            userData={userData}
            formatRp={formatRp}
            onKembali={kembaliHome}
            onBerhasil={terimaPembayaran}
            onPesan={setPopupMsg}
          />
        );

      case 'withdraw':
        return (
          <Tarik
            userData={userData}
            formatRp={formatRp}
            historyData={historyData}
            onKembali={kembaliHome}
            onRekening={bukaRekeningDariTarik}
            onLupaPin={bukaKeamananDariTarik}
            onSukses={setelahTarikSukses}
          />
        );

      case 'invest':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8 mt-2">
            <Invest
              products={investmentProducts}
              status={statusKatalog}
              muatUlang={fetchKatalog}
              onDetail={pilihDetailProduk}
              formatRp={formatRp}
            />
          </div>
        );

      case 'product_detail':
        if (!selectedDetail) return null;
        return (
          <div className="animate-in slide-in-from-right-8 duration-300">
            <DetailProduk
              produk={selectedDetail}
              saldo={parseInt(userData?.saldo || 0)}
              formatRp={formatRp}
              onKembali={kembaliKeInvest}
              onBeli={beliDetailProduk}
              onTambahSaldo={bukaDeposit}
            />
          </div>
        );

      case 'portfolio':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Portofolio
              activeInvestments={activeInvestments}
              status={statusInvestasi}
              saldo={parseInt(userData?.saldo || 0)}
              totalProfitInvest={totalProfitInvest}
              formatRp={formatRp}
              muatUlang={muatUlangInvestasi}
              setActiveTab={setActiveTab}
            />
          </div>
        );

      case 'jaringan':
      case 'referral':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Jaringan
              namaPengguna={userData?.username || ''}
              kodeReferral={userData?.extplayer || ''}
              data={jaringanData}
              status={statusJaringan}
              muatUlang={muatUlangJaringan}
              onPesan={setPopupMsg}
            />
          </div>
        );

      case 'profile': {
        if (!userData) {
          return (
            <div className="px-6 mt-2">
              <h1 className="font-display text-[28px] leading-tight text-fg">Profil</h1>
              {statusProfil === 'galat' ? (
                <div role="alert" className="mt-5 rounded-2xl border border-danger/40 bg-danger/10 p-5">
                  <p className="text-[14px] font-semibold text-fg">Data profil gagal dimuat.</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">Periksa koneksi Anda, lalu coba lagi.</p>
                  <Tombol type="button" variasi="kedua" className="mt-4" onClick={muatUlangProfil}>
                    Coba lagi
                  </Tombol>
                </div>
              ) : (
                <div role="status" aria-live="polite" className="mt-5 space-y-3">
                  <div className="flex items-center gap-4 rounded-3xl border border-line bg-surface p-5">
                    <div className="h-14 w-14 shrink-0 animate-pulse rounded-full bg-surface-2" aria-hidden="true" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-32 animate-pulse rounded bg-surface-2" aria-hidden="true" />
                      <div className="h-3 w-20 animate-pulse rounded bg-surface-2" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="text-[12.5px] text-fg-muted">Memuat profil...</p>
                </div>
              )}
            </div>
          );
        }

        const keanggotaan = hitungKeanggotaan(userData.total_investasi, userData.jumlah_referral);
        const levelBerikutnya = keanggotaan.berikutnya;

        const menu = [
          { id: 'bank_accounts', ikon: 'bank', label: 'Rekening Bank', keterangan: 'Rekening untuk penarikan dana' },
          { id: 'security', ikon: 'shield-check', label: 'Keamanan & PIN', keterangan: 'PIN dan kata sandi akun' },
          { id: 'settings', ikon: 'sliders-horizontal', label: 'Pengaturan Akun', keterangan: 'Data pribadi dan bantuan' },
          { id: 'privacy', ikon: 'lock-key', label: 'Kebijakan Privasi', keterangan: 'Cara kami mengelola data Anda' },
        ] as const;

        const warnaMasuk = isDarkMode ? 'text-emerald-400' : 'text-emerald-700';
        const warnaPending = isDarkMode ? 'text-amber-400' : 'text-amber-700';

        const aktivitasTampil = tabAktivitas === 'deposit' ? aktivitasDeposit : aktivitasWithdraw;

        return (
          <div className="px-6 mt-2">
            <h1 className="font-display text-[28px] leading-tight text-fg">Profil</h1>
            <p className="mt-1.5 max-w-[38ch] text-[12.5px] leading-relaxed text-fg-muted">
              Kelola data akun, rekening, dan keamanan Anda.
            </p>

            {statusProfil === 'galat' && (
              <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3">
                <p className="text-[12.5px] text-fg">Data profil mungkin belum terbaru.</p>
                <button
                  type="button"
                  onClick={muatUlangProfil}
                  className="inline-flex min-h-11 items-center px-1 text-[12.5px] font-semibold text-danger underline underline-offset-2"
                >
                  Coba lagi
                </button>
              </div>
            )}

            <section aria-label="Identitas akun" className="mt-5 flex items-center gap-3.5 border-b border-line pb-5">
              <div
                aria-hidden="true"
                className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold-kuat/40 bg-surface font-display text-xl text-gold-kuat"
              >
                {String(userData.username || '?').charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-[18px] font-semibold text-fg">{userData.username}</h2>
                <p className="mt-0.5 text-[12.5px] text-fg-muted">Anggota {keanggotaan.level.nama}</p>
              </div>
            </section>

            <section
              aria-labelledby="judul-level-profil"
              className="latar-dalam mt-5 rounded-2xl border border-gold-kuat/35 bg-surface p-5"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold-kuat/35 bg-gold-kuat/10 text-gold-kuat">
                  <Ikon nama="medal" className="h-6 w-6" />
                </span>
                <span className="min-w-0">
                  <span id="judul-level-profil" className="block text-[12px] text-fg-muted">
                    Level Keanggotaan
                  </span>
                  <span className="mt-0.5 block font-display text-[25px] leading-none text-fg">
                    {keanggotaan.level.nama}
                  </span>
                </span>
              </div>

              {levelBerikutnya && keanggotaan.progresInvestasi && keanggotaan.progresReferral ? (
                <div className="mt-4 border-t border-line pt-4">
                  <p className="text-[12.5px] text-fg-muted">
                    Menuju <span className="font-medium text-fg">{levelBerikutnya.nama}</span>
                  </p>
                  <div className="mt-3 space-y-3">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[12px] text-fg-muted">Total investasi</span>
                        <span className="angka text-[12px] text-fg">
                          {formatRp(keanggotaan.progresInvestasi.sekarang)} / {formatRp(keanggotaan.progresInvestasi.target)}
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label="Progres investasi ke level berikutnya"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={keanggotaan.progresInvestasi.persen}
                        className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
                      >
                        <div
                          className="h-full rounded-full bg-gold"
                          style={{ width: `${keanggotaan.progresInvestasi.persen}%` }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[12px] text-fg-muted">Anggota diajak</span>
                        <span className="angka text-[12px] text-fg">
                          {keanggotaan.progresReferral.sekarang} / {keanggotaan.progresReferral.target} orang
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label="Progres anggota diajak ke level berikutnya"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={keanggotaan.progresReferral.persen}
                        className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
                      >
                        <div
                          className="h-full rounded-full bg-gold"
                          style={{ width: `${keanggotaan.progresReferral.persen}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-4 border-t border-line pt-4 text-[12.5px] leading-relaxed text-fg-muted">
                  Anda sudah mencapai level tertinggi dan menikmati seluruh benefit Premium.
                </p>
              )}

              <button
                type="button"
                onClick={() => setActiveTab('level_keanggotaan')}
                className="mt-4 flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-line bg-surface-2 px-3.5 text-left transition-colors hover:border-gold/45 active:bg-surface"
              >
                <span className="text-[13px] font-semibold text-fg">Lihat cara naik level dan benefit</span>
                <Ikon nama="caret-right" className="h-4 w-4 shrink-0 text-fg-muted" />
              </button>
            </section>

            <section
              aria-labelledby="judul-tema"
              className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                  <Ikon nama={isDarkMode ? 'moon-stars' : 'sun'} className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span id="judul-tema" className="block text-[14px] font-medium text-fg">Tema Aplikasi</span>
                  <span className="mt-0.5 block text-[12px] text-fg-muted">
                    Pilih tampilan gelap atau terang.
                  </span>
                </span>
              </div>
              <div role="group" aria-label="Pilihan tema" className="flex shrink-0 rounded-xl border border-line bg-surface-2 p-0.5">
                <button
                  type="button"
                  aria-pressed={!isDarkMode}
                  onClick={() => ubahTema(false)}
                  className={`inline-flex min-h-11 items-center rounded-lg px-3 text-[12px] font-semibold transition-colors ${!isDarkMode ? 'bg-gold text-gold-fg' : 'text-fg-muted hover:text-fg'}`}
                >
                  Terang
                </button>
                <button
                  type="button"
                  aria-pressed={isDarkMode}
                  onClick={() => ubahTema(true)}
                  className={`inline-flex min-h-11 items-center rounded-lg px-3 text-[12px] font-semibold transition-colors ${isDarkMode ? 'bg-gold text-gold-fg' : 'text-fg-muted hover:text-fg'}`}
                >
                  Gelap
                </button>
              </div>
            </section>

            <section aria-labelledby="judul-aktivitas-profil" className="mt-6">
              <h2 id="judul-aktivitas-profil" className="text-[12.5px] font-medium text-fg-muted">
                Riwayat
              </h2>

              <div
                role="tablist"
                aria-label="Jenis aktivitas"
                className="mt-2 flex rounded-xl border border-line bg-surface-2 p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-aktivitas-deposit"
                  aria-selected={tabAktivitas === 'deposit'}
                  aria-controls="panel-aktivitas"
                  tabIndex={tabAktivitas === 'deposit' ? 0 : -1}
                  onClick={() => setTabAktivitas('deposit')}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setTabAktivitas('withdraw');
                      document.getElementById('tab-aktivitas-withdraw')?.focus();
                    }
                  }}
                  className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-lg px-3 text-[12.5px] font-semibold transition-colors ${tabAktivitas === 'deposit' ? 'bg-gold text-gold-fg' : 'text-fg-muted hover:text-fg'}`}
                >
                  Deposit
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-aktivitas-withdraw"
                  aria-selected={tabAktivitas === 'withdraw'}
                  aria-controls="panel-aktivitas"
                  tabIndex={tabAktivitas === 'withdraw' ? 0 : -1}
                  onClick={() => setTabAktivitas('withdraw')}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                      e.preventDefault();
                      setTabAktivitas('deposit');
                      document.getElementById('tab-aktivitas-deposit')?.focus();
                    }
                  }}
                  className={`inline-flex min-h-11 flex-1 items-center justify-center rounded-lg px-3 text-[12.5px] font-semibold transition-colors ${tabAktivitas === 'withdraw' ? 'bg-gold text-gold-fg' : 'text-fg-muted hover:text-fg'}`}
                >
                  Withdraw
                </button>
              </div>

              {aktivitasTampil.length === 0 ? (
                <p
                  id="panel-aktivitas"
                  role="tabpanel"
                  aria-labelledby={`tab-aktivitas-${tabAktivitas}`}
                  className="mt-2 rounded-2xl border border-dashed border-line bg-surface px-4 py-6 text-center text-[12.5px] text-fg-muted"
                >
                  {tabAktivitas === 'deposit'
                    ? 'Belum ada riwayat deposit dan profit.'
                    : 'Belum ada riwayat penarikan.'}
                </p>
              ) : (
                <ul
                  id="panel-aktivitas"
                  role="tabpanel"
                  aria-labelledby={`tab-aktivitas-${tabAktivitas}`}
                  className="mt-2 max-h-51 overflow-y-auto overflow-x-hidden overscroll-contain rounded-2xl border border-line bg-surface"
                >
                  {aktivitasTampil.map((trx, i) => {
                    const status = String(trx.status || '').toLowerCase();
                    const pending = status === 'pending';
                    const gagal = status === 'failed';
                    const masuk = trx.jenis === 'deposit' || trx.jenis === 'komisi';
                    const wujud = pending ? 'pending' : gagal ? 'gagal' : masuk ? 'masuk' : 'keluar';
                    const judul =
                      trx.jenis === 'komisi' ||
                      String(trx.jenis || '').toLowerCase() === 'profit' ||
                      trx.metode?.toLowerCase().includes('profit') === true
                        ? (trx.metode ?? 'Komisi Referral')
                        : `${trx.jenis} ${trx.metode}`;
                    const nominal = parseInt(String(trx.nominal ?? 0), 10).toLocaleString('id-ID');
                    const warna =
                      wujud === 'pending'
                        ? warnaPending
                        : wujud === 'masuk'
                          ? warnaMasuk
                          : 'text-danger';
                    const tanda = wujud === 'pending' || wujud === 'gagal' ? '' : wujud === 'masuk' ? '+' : '-';

                    return (
                      <li
                        key={i}
                        className="flex min-h-16 items-center justify-between gap-3 border-b border-line px-4 py-3.5 last:border-b-0"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2">
                            <Ikon
                              nama={wujud === 'pending' ? 'clock' : wujud === 'masuk' ? 'arrow-down' : 'arrow-up'}
                              className={`h-5 w-5 ${warna}`}
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-medium capitalize text-fg">{judul}</p>
                            <p className="mt-0.5 truncate text-[12px] leading-relaxed text-fg-muted">
                              {trx.status}
                              {trx.reference_id ? ` · ${trx.reference_id}` : ''}
                            </p>
                          </div>
                        </div>
                        <span className={`angka shrink-0 text-[13px] font-semibold ${warna}`}>
                          {tanda ? `${tanda} ` : ''}Rp {nominal}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <section aria-labelledby="judul-kelola" className="mt-6">
              <h2 id="judul-kelola" className="text-[12.5px] font-medium text-fg-muted">Kelola akun</h2>
              <div className="mt-2 overflow-hidden rounded-2xl border border-line bg-surface">
                {menu.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id === 'privacy') {
                        setActiveModal('privacy');
                        return;
                      }
                      if (item.id === 'bank_accounts') setAsalRekening('profile');
                      if (item.id === 'security') setAsalKeamanan('profile');
                      setActiveTab(item.id);
                    }}
                    className="flex min-h-16 w-full items-center justify-between gap-3 border-b border-line px-4 py-3.5 text-left transition-colors last:border-b-0 hover:bg-surface-2 active:bg-surface-2"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                        <Ikon nama={item.ikon} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[14px] font-medium text-fg">{item.label}</span>
                        <span className="mt-0.5 block text-[12px] leading-relaxed text-fg-muted">
                          {item.keterangan}
                        </span>
                      </span>
                    </span>
                    <Ikon nama="caret-right" className="h-4 w-4 shrink-0 text-fg-muted" />
                  </button>
                ))}
              </div>
            </section>

            <Tombol type="button" variasi="bahaya" penuh className="mt-6" onClick={() => setShowLogoutConfirm(true)}>
              <Ikon nama="sign-out" className="h-5 w-5" />
              Keluar akun
            </Tombol>
          </div>
        );
      }

      case 'level_keanggotaan':
        return (
          <div className="animate-in slide-in-from-right-8 duration-300">
            <LevelKeanggotaan
              totalInvestasi={userData?.total_investasi}
              jumlahReferral={userData?.jumlah_referral}
              formatRp={formatRp}
              onKembali={kembaliKeProfil}
            />
          </div>
        );

      case 'bank_accounts':
        return (
          <RekeningBank
            userData={userData}
            asal={asalRekening}
            onKembali={kembaliDariRekening}
            onPesan={setPopupMsg}
            onTersimpan={setelahRekeningTersimpan}
          />
        );

      case 'security':
        return (
          <div className="px-6 mt-2">
            <div className="mb-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveTab(asalKeamanan === 'withdraw' ? 'withdraw' : 'profile')
                }
                aria-label={
                  asalKeamanan === 'withdraw' ? 'Kembali ke Tarik Dana' : 'Kembali ke Profil'
                }
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-fg transition-colors hover:border-gold/45 hover:bg-surface-2 active:bg-surface-2"
              >
                <Ikon nama="arrow-left" className="h-5 w-5" />
              </button>
              <h1 className="font-display text-[26px] leading-tight text-fg">Keamanan & PIN</h1>
            </div>

            <p className="mb-4 max-w-[38ch] text-[12.5px] leading-relaxed text-fg-muted">Atur PIN dan kata sandi untuk menjaga akses akun Anda.</p>

            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              {[
                { id: 'change_pin', ikon: 'lock-key' as const, title: 'Ubah PIN Transaksi', desc: 'PIN 6 angka untuk keamanan penarikan dana' },
                { id: 'change_password', ikon: 'password' as const, title: 'Ubah Kata Sandi', desc: 'Kata sandi untuk masuk ke aplikasi' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveModal(item.id)}
                  className="flex min-h-16 w-full items-center justify-between gap-3 border-b border-line px-4 py-3.5 text-left transition-colors last:border-b-0 hover:bg-surface-2 active:bg-surface-2"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                      <Ikon nama={item.ikon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14px] font-medium text-fg">{item.title}</span>
                      <span className="mt-0.5 block text-[12px] leading-relaxed text-fg-muted">{item.desc}</span>
                    </span>
                  </span>
                  <Ikon nama="caret-right" className="h-4 w-4 shrink-0 text-fg-muted" />
                </button>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="px-6 mt-2">
            <div className="mb-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                aria-label="Kembali ke Profil"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-fg transition-colors hover:border-gold/45 hover:bg-surface-2 active:bg-surface-2"
              >
                <Ikon nama="arrow-left" className="h-5 w-5" />
              </button>
              <h1 className="font-display text-[26px] leading-tight text-fg">Pengaturan Akun</h1>
            </div>

            <p className="mb-4 max-w-[38ch] text-[12.5px] leading-relaxed text-fg-muted">Kelola data pribadi, notifikasi, dan informasi layanan.</p>

            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              {[
                { id: 'personal_info', ikon: 'identification-card' as const, title: 'Informasi Pribadi', desc: 'Username, email, dan nomor WhatsApp' },
                { id: 'notifications', ikon: 'bell-simple' as const, title: 'Notifikasi', desc: 'Atur pemberitahuan aplikasi dan email' },
                { id: 'help_center', ikon: 'headset' as const, title: 'Pusat Bantuan', desc: 'Hubungi layanan pelanggan' },
                { id: 'terms', ikon: 'file-text' as const, title: 'Syarat & Ketentuan', desc: 'Ketentuan penggunaan aplikasi' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveModal(item.id);
                  }}
                  className="flex min-h-16 w-full items-center justify-between gap-3 border-b border-line px-4 py-3.5 text-left transition-colors last:border-b-0 hover:bg-surface-2 active:bg-surface-2"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                      <Ikon nama={item.ikon} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14px] font-medium text-fg">{item.title}</span>
                      <span className="mt-0.5 block text-[12px] leading-relaxed text-fg-muted">{item.desc}</span>
                    </span>
                  </span>
                  <Ikon nama="caret-right" className="h-4 w-4 text-fg-muted" />
                </button>
              ))}
            </div>

            <p className="mt-8 text-center text-[11px] text-fg-muted">Wealthly Capital v{VERSI_APLIKASI}</p>
          </div>
        );

      default: return null;
    }
  };

  // Kelas tema-terang membalik token warna, sehingga komponen baru ikut tema tanpa kelas ganda.
  return (
    <div className="min-h-screen bg-ink text-fg font-sans selection:bg-[#D4AF7C]/30">
      <div className="max-w-md mx-auto bg-ink min-h-screen relative pb-24 sm:border-x sm:border-line sm:shadow-2xl">
        
        <header className="flex justify-between items-center p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center">
              <img 
               src={isDarkMode ? "/dark_logo.png" : "/light_logo.png"} 
                alt="Wealthly Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className={`text-xs ${subText} font-medium`}>Wealthly App</p>
              {userData ? userData.username : 'Memuat...'}
            </div>
          </div>
          <button
            type="button"
            onClick={bukaNotif}
            aria-label={
              unreadCount > 0
                ? `Notifikasi, ${unreadCount} belum dibaca`
                : 'Notifikasi'
            }
            aria-haspopup="dialog"
            aria-expanded={showNotif}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-fg-muted transition-colors hover:border-gold/45 hover:bg-surface-2 hover:text-fg"
          >
            <Ikon nama="bell-simple" className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="angka absolute -right-1 -top-1 grid h-4.5 place-items-center rounded-full bg-gold-kuat px-1 text-[10px] font-bold leading-none text-gold-fg">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        </header>

        <NotifikasiPanel
          buka={showNotif}
          status={statusNotif}
          daftar={notifikasi}
          isDarkMode={isDarkMode}
          onTutup={tutupNotif}
          onMuatUlang={() => {
            if (userData) fetchNotifikasi(userData.id, String(userData.auth_token || ''));
          }}
          onTandaiSemua={tandaiSemuaNotif}
        />

        <main>{renderContent()}</main>

        <ProfileModal
          activeModal={activeModal}
          setActiveModal={setActiveModal}
          userData={userData}
          setPopupMsg={setPopupMsg}
          fetchFreshUserData={fetchFreshUserData}
        />

        <PaymentModal 
          pembayaran={pembayaran} setPembayaran={setPembayaran}
          isDarkMode={isDarkMode} themeText={themeText} borderColor={borderColor} 
          subText={subText} setPopupMsg={setPopupMsg} setActiveTab={setActiveTab}
        />

        <InvestConfirmModal 
          selectedProduct={selectedProduct} setSelectedProduct={setSelectedProduct}
          userData={userData} isDarkMode={isDarkMode} themeText={themeText} 
          borderColor={borderColor} subText={subText} setPopupMsg={setPopupMsg} 
          fetchFreshUserData={fetchFreshUserData} fetchRiwayat={fetchRiwayat} 
          fetchNotifikasi={fetchNotifikasi} fetchInvestasi={fetchInvestasi} 
          setActiveTab={setActiveTab} formatRp={formatRp}
        />

        {/* INI DIA KOMPONEN BOTTOM NAV SAKTI LU */}
        <BottomNav 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
        />

      </div>
      <AlertModal popupMsg={popupMsg} setPopupMsg={setPopupMsg} />
        <LogoutModal 
          showLogoutConfirm={showLogoutConfirm} 
          setShowLogoutConfirm={setShowLogoutConfirm} 
          isDarkMode={isDarkMode} 
          borderColor={borderColor} 
          subText={subText} 
        />

    </div>
  );
}