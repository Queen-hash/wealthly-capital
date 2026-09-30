"use client";

// 1. Gua udah tambahin useEffect di sini
import React, { useState, useEffect } from 'react';
import { 
  Bell, User, ArrowDownToLine, ArrowUpFromLine, 
  Home, PieChart, Wallet, Users, FastForward, Clock,
  Copy, ChevronRight, Settings, Shield, CreditCard, LogOut,
  Cpu, Server, Zap, Activity, ArrowRight, Palette
} from 'lucide-react';

export default function InvestApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [simulatedDays, setSimulatedDays] = useState(12);
  const [depositAmount, setDepositAmount] = useState('');
  const [qrisData, setQrisData] = useState<string | null>(null);  
  const [popupMsg, setPopupMsg] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [paymentMethod, setPaymentMethod] = useState('qris');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [totalSaldo, setTotalSaldo] = useState(24532000);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [securityForm, setSecurityForm] = useState({ oldPass: '', newPass: '', pin: '', passConfirm: '' });
  const [profileForm, setProfileForm] = useState({ username: '', email: '', no_hp: '' });

  // 2. Gua tambahin mesin penarik data riwayat di sini
  const fetchRiwayat = async () => {
    try {
      const res = await fetch("http://192.168.1.10/api_wealthly/riwayat.php");
      const data = await res.json();
      if (data.status === 'success') {
        setHistoryData(data.data);
        // Hapus mesin hitung saldo lokal, biarkan userData.saldo yang bekerja!
      }
    } catch (e) {
      console.error("Gagal tarik riwayat", e);
    }
  };

  // Hapus pengecekan 'if (activeTab === history)' biar saldonya selalu update setiap lu pindah menu
  useEffect(() => {
    fetchRiwayat();
  }, [activeTab]);

  const themeBg = isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F7F7F5]';
  const themeText = isDarkMode ? 'text-[#F7F7F5]' : 'text-slate-800';
  const cardBg = isDarkMode ? 'bg-slate-800/40' : 'bg-white shadow-sm';
  const borderColor = isDarkMode ? 'border-slate-700' : 'border-slate-200';
  const subText = isDarkMode ? 'text-slate-400' : 'text-slate-500';
  const navBg = isDarkMode ? 'bg-[#0F172A]/95' : 'bg-white/95';

  const formatRp = (angka: number) => {
    // Tarik angka format bawaan sistem, lalu kita paksa regex biar spasinya selalu konsisten (Rp + Spasi + Angka) di semua HP!
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR', 
      minimumFractionDigits: 0 
    }).format(angka).replace(/^Rp\s*/, 'Rp ');
  };

  // State kosong penampung data dari database
  const [investmentProducts, setInvestmentProducts] = useState<any[]>([]);

  // Mesin penarik katalog dari file get_katalog.php
  const fetchKatalog = async () => {
    try {
      const res = await fetch("http://192.168.1.10/api_wealthly/get_investasi.php");
      const data = await res.json();
      if (data.status === 'success') {
        const formatted = data.data.map((item: any, idx: number) => {
          // Rotasi ikon otomatis (Cpu, Server, Zap) biar desain tetep bervariasi
          let IconComp = Cpu;
          if (idx % 3 === 1) IconComp = Server;
          if (idx % 3 === 2) IconComp = Zap;

          return {
            id: item.id,
            title: item.nama_paket,
            desc: item.sub_judul,
            icon: <IconComp className="w-6 h-6 text-[#D4AF7C]" />,
            minInvest: parseInt(item.harga),
            dailyProfit: parseInt(item.profit_harian),
            duration: parseInt(item.durasi_hari),
            about: item.deskripsi, 
            howItWorks: item.cara_kerja 
          };
        });
        setInvestmentProducts(formatted);
      }
    } catch (e) {
      console.error("Gagal tarik data investasi:", e);
    }
  };

  // Panggil mesin penarik saat halaman dibuka
  useEffect(() => {
    fetchKatalog();
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Saldo Portofolio */}
            <section className="px-6 pt-2 pb-6">
              <p className={`${subText} text-sm font-medium mb-1`}>Total Portofolio (Aktif)</p>
                <div className="flex items-baseline gap-2">
                  <h1 suppressHydrationWarning className="text-3xl font-bold tracking-tight">
                    {formatRp(userData?.saldo || 0)}
                  </h1>
                </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="px-2 py-1 rounded-md bg-[#D4AF7C]/10 border border-[#D4AF7C]/20 flex items-center gap-1">
                  <Activity className="w-3 h-3 text-[#D4AF7C]" />
                  {/* Di-nol-kan sementara sampai fitur profit AI jalan */}
                  <span className="text-[#D4AF7C] text-xs font-semibold">+ {formatRp(totalProfitInvest)}</span>
                </div>
                <span className={`${subText} text-xs`}>Profit Keseluruhan</span>
              </div>
            </section>

            {/* Tombol Aksi */}
            <section className="px-6 mb-6 flex justify-between gap-4">
              <button 
                onClick={() => setActiveTab('deposit')} 
                className="flex-1 bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3 rounded-xl font-bold text-sm transition-all flex flex-col items-center justify-center gap-1 shadow-lg shadow-[#D4AF7C]/20"
              >
                <ArrowDownToLine className="w-5 h-5" /> Deposit
              </button>
              <button 
                onClick={() => setActiveTab('withdraw')}
                className={`flex-1 ${isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-[#F7F7F5]' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'} py-3 rounded-xl font-semibold text-sm transition-all flex flex-col items-center justify-center gap-1 border ${borderColor}`}
              >
                <ArrowUpFromLine className="w-5 h-5" /> Tarik
              </button>
            </section>

            {/* Grid Statistik Cepat */}
            <section className="px-6 mb-6 grid grid-cols-2 gap-4">
              <div className={`${cardBg} border ${borderColor} p-4 rounded-2xl`}>
                <div className="w-8 h-8 rounded-full bg-[#D4AF7C]/10 flex items-center justify-center mb-2">
                  <Zap className="w-4 h-4 text-[#D4AF7C]" />
                </div>
                <p className={`text-xs ${subText} mb-0.5`}>Bot AI Aktif</p>
                <p className="text-sm font-bold">{activeInvestments.length} Kontrak</p>
              </div>
              <div className={`${cardBg} border ${borderColor} p-4 rounded-2xl`}>
                <div className="w-8 h-8 rounded-full bg-[#D4AF7C]/10 flex items-center justify-center mb-2">
                  <Users className="w-4 h-4 text-[#D4AF7C]" />
                </div>
                <p className={`text-xs ${subText} mb-0.5`}>Bonus Referral</p>
                <p className="text-sm font-bold">{formatRp(0)}</p>
              </div>
            </section>

            {/* Widget Investasi Berjalan (Mini) */}
            <section className="px-6 mb-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-base font-bold">Berjalan Saat Ini</h3>
                <button onClick={() => setActiveTab('invest')} className="text-xs text-[#D4AF7C] flex items-center gap-1 hover:underline">
                  Detail <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              {activeInvestments.length === 0 ? (
                <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-[#0F172A]' : 'bg-white'} border ${borderColor} relative overflow-hidden group cursor-pointer shadow-sm`} onClick={() => setActiveTab('invest')}>
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF7C]"></div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-sm">Belum ada paket aktif</h3>
                        <p className="text-[#D4AF7C] text-xs font-semibold mt-1">
                          + {formatRp(0)} <span className={`${subText} font-normal`}>terkumpul</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`text-xs ${subText} flex items-center justify-end gap-1`}><Clock className="w-3 h-3"/> 0/0 Hari</p>
                      </div>
                    </div>
                    <div className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'} rounded-full h-1.5 mt-3`}>
                      <div className="bg-[#D4AF7C] h-1.5 rounded-full transition-all duration-300" style={{ width: '0%' }}></div>
                    </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {activeInvestments.map((inv: any, idx: number) => {
                    const progress = (inv.hari_berjalan / inv.durasi_hari) * 100;
                    const profitSkrg = inv.hari_berjalan * inv.profit_harian;
                    return (
                      <div key={idx} className={`p-4 rounded-2xl ${isDarkMode ? 'bg-[#0F172A]' : 'bg-white'} border ${borderColor} relative overflow-hidden group cursor-pointer shadow-sm`} onClick={() => setActiveTab('portfolio')}>
                          <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF7C]"></div>
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-bold text-sm">{inv.nama_produk}</h3>
                              <p className="text-[#D4AF7C] text-xs font-semibold mt-1">
                                + {formatRp(profitSkrg)} <span className={`${subText} font-normal`}>terkumpul</span>
                              </p>
                            </div>
                            <div className="text-right">
                              <p className={`text-xs ${subText} flex items-center justify-end gap-1`}><Clock className="w-3 h-3"/> {inv.hari_berjalan}/{inv.durasi_hari} Hari</p>
                            </div>
                          </div>
                          <div className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'} rounded-full h-1.5 mt-3`}>
                            <div className="bg-[#D4AF7C] h-1.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                          </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </section>

            {/* Aktivitas Terakhir */}
            <section className="px-6 mb-4">
              <h3 className="text-base font-bold mb-3">Aktivitas Terakhir</h3>
             <div className="flex flex-col gap-3">
                {historyData.length === 0 ? (
                  <p className={`text-xs text-center p-4 ${subText}`}>Belum ada aktivitas</p>
                ) : (
                  // Ambil maksimal 3 transaksi terbaru aja buat di Beranda
                  historyData.slice(0, 3).map((trx, i) => (
                    <div key={i} className={`flex justify-between items-center ${cardBg} border ${borderColor} p-3.5 rounded-xl`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${trx.jenis === 'deposit' ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
                          {trx.jenis === 'deposit' ? <ArrowDownToLine className="w-4 h-4 text-emerald-500" /> : <ArrowUpFromLine className="w-4 h-4 text-red-500" />}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold capitalize">
                            {trx.metode.toLowerCase().includes('profit') ? trx.metode : `${trx.jenis} ${trx.metode}`}
                          </span>
                          <span className={`text-[10px] ${subText}`}>{trx.status} • {trx.reference_id}</span>
                        </div>
                      </div>
                      <span className={`text-sm font-bold ${trx.jenis === 'deposit' ? 'text-emerald-500' : 'text-red-500'}`}>
                        {trx.jenis === 'deposit' ? '+' : '-'} Rp {parseInt(trx.nominal).toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        );

        case 'deposit':
        return (
          <div className="animate-in slide-in-from-right-8 duration-300 px-6 mt-2">
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => setActiveTab('home')} className={`p-2 rounded-xl ${cardBg} border ${borderColor} hover:opacity-70 transition-opacity`}>
                <ChevronRight className={`w-5 h-5 rotate-180 ${themeText}`} />
              </button>
              <h2 className="text-xl font-bold">Deposit Dana</h2>
            </div>

            <div className={`mb-6 p-5 rounded-2xl ${cardBg} border ${borderColor}`}>
              <p className={`text-xs ${subText} mb-2`}>Nominal Deposit</p>
              <div className="flex items-center bg-transparent border-b-2 border-slate-500/30 focus-within:border-[#D4AF7C] transition-colors pb-2 mb-4">
                <span className="text-2xl font-bold mr-2">Rp</span>
                <input 
                  type="number" 
                  className={`w-full bg-transparent text-2xl font-bold outline-none ${themeText} placeholder:text-slate-500/50`}
                  placeholder="0"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                />
              </div>
              
              <div className="flex gap-2">
                {[50000, 100000, 500000].map((nom) => (
                  <button 
                    key={nom} 
                    onClick={() => setDepositAmount(nom.toString())}
                    className={`flex-1 py-2 rounded-lg text-xs font-semibold border ${borderColor} hover:border-[#D4AF7C] hover:text-[#D4AF7C] transition-colors`}
                  >
                    {formatRp(nom).replace('Rp', '')}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-bold mb-3">Metode Pembayaran</h3>
              
              <div className="flex flex-col gap-3">
                <div 
                  onClick={() => setPaymentMethod('qris')}
                  className={`relative p-4 rounded-xl border-2 ${paymentMethod === 'qris' ? 'border-[#D4AF7C] ' + (isDarkMode ? 'bg-[#D4AF7C]/10' : 'bg-[#D4AF7C]/5') : borderColor + ' ' + cardBg} cursor-pointer transition-all`}
                >
                  {paymentMethod === 'qris' && (
                    <div className="absolute -top-2.5 right-3 bg-[#D4AF7C] text-[#0F172A] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                      <Zap className="w-3 h-3" /> Rekomendasi (Instan)
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg p-1 flex items-center justify-center">
                        <span className="text-blue-800 font-extrabold text-[10px] italic">QRIS</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm">QR Code (QRIS)</p>
                        <p className={`text-[10px] ${subText}`}>Scan via M-Banking / E-Wallet</p>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full transition-all ${paymentMethod === 'qris' ? 'border-[5px] border-[#D4AF7C] bg-white' : 'border-2 ' + borderColor}`}></div>
                  </div>
                </div>

                <div 
                  onClick={() => setPaymentMethod('va')}
                  className={`p-4 rounded-xl border-2 ${paymentMethod === 'va' ? 'border-[#D4AF7C] ' + (isDarkMode ? 'bg-[#D4AF7C]/10' : 'bg-[#D4AF7C]/5') : borderColor + ' ' + cardBg} cursor-pointer transition-all`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'} rounded-lg p-1 flex items-center justify-center`}>
                         <CreditCard className={`w-5 h-5 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Transfer Bank/E-Wallet</p>
                        <p className={`text-[10px] ${subText}`}>BCA, Mandiri, BNI, BRI, DANA</p>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full transition-all ${paymentMethod === 'va' ? 'border-[5px] border-[#D4AF7C] bg-white' : 'border-2 ' + borderColor}`}></div>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={async () => {
                if (!depositAmount || parseInt(depositAmount) < 50000) {
                  setPopupMsg("Minimal deposit Rp 50.000. Silakan masukkan nominal yang valid.");
                  return;
                }
                
                try {
                  const res = await fetch('http://192.168.1.10/api_wealthly/deposit.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      nominal: depositAmount,
                      metode: paymentMethod
                    })
                  });
                  
                  const textRes = await res.text();
                  let data;
                  try {
                    data = JSON.parse(textRes);
                  } catch (e) {
                    console.error("Respon server mentah:", textRes);
                    setPopupMsg("Server PHP ngirim format bukan JSON. Cek console log!");
                    return;
                  }
                  
                  if (data.status === 'success') {
                    setQrisData(data.reference_id); 
                  } else {
                    setPopupMsg(data.pesan || "Transaksi gagal diproses oleh server.");
                  }
                } catch (error) {
                  console.error(error);
                  setPopupMsg("Gagal konek ke server XAMPP! Pastikan Apache dan MySQL nyala.");
                }
              }}
              className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#D4AF7C]/20"
            >
              Lanjutkan Pembayaran
            </button>

            {qrisData && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
                <div className={`w-full max-w-md p-6 r
                  
                  ounded-2xl border-2 border-[#D4AF7C] ${isDarkMode ? 'bg-slate-800' : 'bg-white'} flex flex-col items-center shadow-2xl relative zoom-in-95`}>
                  
                  {/* Tombol Tutup (Silang) di pojok kanan atas */}
                  <button 
                    onClick={() => { setQrisData(null); setProofFile(null); }}
                    className="absolute top-4 right-4 text-slate-400 hover:text-red-500 font-bold"
                  >
                    ✕
                  </button>

                  {/* Konten Popup (QRIS atau Bank) */}
                  {paymentMethod === 'qris' ? (
                    <>
                      <p className={`${themeText} font-bold mb-2 text-center mt-2`}>Scan QRIS ini untuk membayar</p>
                      <img 
                        src="/qris-gopay.png" 
                        alt="QRIS GoPay"
                        className="w-48 h-48 mb-2 shadow-lg p-2 border rounded-xl object-contain bg-white"
                      />
                    </>
                  ) : (
                    <>
                      <p className={`${themeText} font-bold mb-4 text-center mt-2`}>Transfer ke Rekening Berikut:</p>
                      <div className={`w-full ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'} p-4 rounded-xl border ${borderColor} mb-2 text-center`}>
                        <p className={`${subText} text-sm mb-1`}>Bank BCA</p>
                        <p className={`text-2xl font-black ${themeText} tracking-wider`}>1234 5678 90</p>
                        <p className={`${subText} font-medium text-sm mt-1`}>a.n. Wealthly Capital</p>
                      </div>
                    </>
                  )}

                  {/* Menampilkan No. Ref hasil generate PHP */}
                  <div className="w-full text-center mb-4">
                    <p className={`text-xs ${subText}`}>No. Ref Anda:</p>
                    <p className="font-mono font-bold text-lg text-[#D4AF7C]">{qrisData}</p>
                  </div>

                  {/* Form Upload Bukti */}
                  <div className={`w-full mb-4 ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'} p-3 rounded-xl border ${borderColor}`}>
                    <p className={`text-xs font-bold ${themeText} mb-2`}>Upload Bukti Transfer (*wajib):</p>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => setProofFile(e.target.files ? e.target.files[0] : null)}
                      className="w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#D4AF7C] file:text-[#0F172A] hover:file:bg-[#c29b62] transition-colors cursor-pointer"
                    />
                  </div>
                  
                  {/* Tombol Eksekusi */}
                  <button 
                    onClick={async () => {
                      if (!proofFile) {
                        setPopupMsg("Upload bukti transfernya dulu boss!");
                        return;
                      }

                      const formData = new FormData();
                      formData.append('bukti', proofFile);
                      formData.append('reference_id', qrisData);

                      try {
                        const res = await fetch('http://192.168.1.10/api_wealthly/upload_bukti.php', {
                          method: 'POST',
                          body: formData
                        });
                        
                        const textRes = await res.text();
                        let data;
                        try {
                          data = JSON.parse(textRes);
                        } catch (e) {
                          setPopupMsg("PHP error nih boss, cek console log!");
                          return;
                        }

                        if (data.status === 'success') {
                          // Pesan sukses sesuai permintaan lu
                          setPopupMsg("Silahkan konfirmasi pembayaran melalui admin");
                          
                          setQrisData(null); 
                          setProofFile(null); 
                          setActiveTab('portfolio'); 
                        } else {
                          setPopupMsg("Gagal: " + data.pesan);
                        }
                      } catch (e) {
                        setPopupMsg("Waduh, gagal ngirim bukti ke server nih boss.");
                      }
                    }}
                    className="w-full bg-[#0F172A] hover:bg-slate-800 text-[#F7F7F5] py-3 rounded-xl font-bold text-sm transition-all shadow-lg"
                  >
                    Saya Sudah Membayar
                  </button>
                </div>
              </div>
            )}
          </div>
        );
        
        case 'withdraw':
        return (
          <div className="animate-in slide-in-from-right-8 duration-300 px-6 mt-2">
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => setActiveTab('home')} className={`p-2 rounded-xl ${cardBg} border ${borderColor} hover:opacity-70 transition-opacity`}>
                <ChevronRight className={`w-5 h-5 rotate-180 ${themeText}`} />
              </button>
              <h2 className="text-xl font-bold">Tarik Dana</h2>
            </div>
            
            <div className={`mb-4 p-4 rounded-xl border ${borderColor} ${isDarkMode ? 'bg-slate-800/60' : 'bg-slate-100'}`}>
               <p className={`text-xs ${subText} mb-1`}>Saldo Tersedia (Bisa Ditarik)</p>
               <p className="text-lg font-bold text-[#D4AF7C]">{formatRp(userData?.saldo || 0)}</p>
            </div>

            <div className={`mb-6 p-5 rounded-2xl ${cardBg} border ${borderColor}`}>
              <p className={`text-xs ${subText} mb-2`}>Nominal Penarikan</p>
              <div className="flex items-center bg-transparent border-b-2 border-slate-500/30 focus-within:border-[#D4AF7C] transition-colors pb-2 mb-4">
                <span className="text-2xl font-bold mr-2">Rp</span>
                <input 
                  type="number" 
                  className={`w-full bg-transparent text-2xl font-bold outline-none ${themeText} placeholder:text-slate-500/50`}
                  placeholder="0"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                />
              </div>
              <div className="flex justify-between items-center">
                <span className={`text-[10px] ${subText}`}>Min. penarikan Rp 50.000</span>
                <button onClick={() => setWithdrawAmount(userData?.saldo || '0')} className="text-xs text-[#D4AF7C] font-semibold hover:underline">Tarik Semua</button>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-bold mb-3">Tujuan Penarikan</h3>
              <div className={`p-4 rounded-xl border ${borderColor} ${cardBg} flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'} rounded-lg p-1 flex items-center justify-center`}>
                    <CreditCard className={`w-5 h-5 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`} />
                  </div>
                  <div>
                    {/* Mengambil data bank dari database */}
                    <p className="text-sm font-bold uppercase">{userData?.nama_bank || 'Bank belum ada'}</p>
                    <p className={`text-xs ${subText}`}>{userData?.no_rekening || '-'} • {userData?.nama_rekening || '-'}</p>
                  </div>
                </div>
                <button onClick={() => setActiveTab('bank_accounts')} className="text-xs text-[#D4AF7C] font-semibold hover:underline">Ubah</button>
              </div>
            </div>

            <button 
              onClick={async () => {
                const nominalTarik = parseInt(withdrawAmount);
                if (!nominalTarik || nominalTarik < 50000) {
                  setPopupMsg("Minimal penarikan adalah Rp 50.000");
                  return;
                }
                if (nominalTarik > parseInt(userData?.saldo || 0)) {
                  setPopupMsg("Saldo tidak mencukupi!");
                  return;
                }

                try {
                  const res = await fetch('http://192.168.1.10/api_wealthly/withdraw.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      id_user: userData.id,
                      nominal: nominalTarik,
                      metode: `${userData.nama_bank} - ${userData.no_rekening} a.n ${userData.nama_rekening}`
                    })
                  });
                  
                  const textRes = await res.text();
                  let data;
                  try {
                    data = JSON.parse(textRes);
                  } catch (e) {
                    setPopupMsg("PHP error, cek console log!"); return;
                  }

                  if (data.status === 'success') {
                    setPopupMsg(data.pesan);
                    setWithdrawAmount(''); 
                    fetchFreshUserData(userData.id); // Segarkan saldo otomatis
                    fetchRiwayat(); // Segarkan riwayat transaksi
                    setActiveTab('portfolio'); // Pindahkan ke halaman riwayat
                  } else {
                    setPopupMsg("Gagal: " + data.pesan);
                  }
                } catch (error) {
                  setPopupMsg("Gagal menghubungi server XAMPP.");
                }
              }}
              className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#D4AF7C]/20"
            >
              Proses Penarikan
            </button>
          </div>
        );

      case 'invest':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <section className="px-6 mb-8 mt-2">
              <h2 className="text-lg font-bold mb-4">Katalog Produk AI</h2>
              <div className="flex flex-col gap-4">
                {investmentProducts.map((product) => (
                  <div key={product.id} className={`${cardBg} border ${borderColor} rounded-2xl p-5 relative overflow-hidden group hover:border-[#D4AF7C]/50 transition-colors`}>
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF7C]"></div>
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl ${isDarkMode ? 'bg-[#0F172A]' : 'bg-slate-100'} border ${borderColor} flex items-center justify-center shrink-0`}>
                        {product.icon}
                      </div>
                      <div>
                        <h3 className="text-base font-bold mb-1">{product.title}</h3>
                        <p className={`text-xs ${subText} leading-relaxed`}>{product.desc}</p>
                      </div>
                    </div>
                    <div className={`grid grid-cols-2 gap-3 mb-4 ${isDarkMode ? 'bg-[#0F172A]' : 'bg-slate-50'} p-3 rounded-xl border ${borderColor}`}>
                      <div>
                        <p className={`text-[10px] ${subText} mb-0.5`}>Durasi Kontrak</p>
                        <p className="text-sm font-semibold">{product.duration} Hari</p>
                      </div>
                      <div>
                        <p className={`text-[10px] ${subText} mb-0.5`}>Profit Harian</p>
                        <p className="text-sm font-bold text-[#D4AF7C]">{formatRp(product.dailyProfit)}</p>
                      </div>
                      <div className={`col-span-2 pt-2 border-t ${borderColor} mt-1 flex justify-between items-center`}>
                        <div>
                          <p className={`text-[10px] ${subText} mb-0.5`}>Min. Investasi</p>
                          <p className="text-sm font-semibold">{formatRp(product.minInvest)}</p>
                        </div>
                        {/* TOMBOL DIUBAH JADI "LIHAT DETAIL" */}
                        <button 
                          onClick={() => {
                            setSelectedDetail(product);
                            setActiveTab('product_detail');
                          }}
                          className="bg-transparent hover:bg-[#D4AF7C]/10 text-[#D4AF7C] border border-[#D4AF7C] px-4 py-2 rounded-lg font-bold text-xs transition-all"
                        >
                          Lihat Detail
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        );

      // --- HALAMAN BARU: DETAIL PRODUK ---
      case 'product_detail':
        if (!selectedDetail) return null;
        return (
          <div className="animate-in slide-in-from-right-8 duration-300 relative pb-24">
            
            {/* Header (Sticky) */}
            <div className={`sticky top-0 z-20 px-6 py-4 flex items-center gap-4 ${navBg} backdrop-blur-md border-b ${borderColor}`}>
              <button 
                onClick={() => setActiveTab('invest')} 
                className={`p-2 rounded-xl ${cardBg} border ${borderColor} hover:opacity-70 transition-opacity`}
              >
                <ChevronRight className={`w-5 h-5 rotate-180 ${themeText}`} />
              </button>
              <h2 className="text-lg font-bold">Detail Investasi</h2>
            </div>

            <div className="px-6 mt-6 mb-8">
              {/* Ikon Produk Besar */}
              <div className={`w-20 h-20 rounded-2xl ${isDarkMode ? 'bg-[#0F172A]' : 'bg-slate-100'} border ${borderColor} flex items-center justify-center mb-6 shadow-lg shadow-[#D4AF7C]/10`}>
                {React.cloneElement(selectedDetail.icon, { className: 'w-10 h-10 text-[#D4AF7C]' })}
              </div>

              <h1 className="text-2xl font-black mb-2">{selectedDetail.title}</h1>
              <p className={`text-sm ${subText} mb-6 leading-relaxed`}>{selectedDetail.desc}</p>

              {/* Kotak Statistik Cepat */}
              <div className={`grid grid-cols-2 gap-3 mb-8 ${isDarkMode ? 'bg-[#0F172A]' : 'bg-slate-50'} p-4 rounded-xl border ${borderColor}`}>
                <div>
                  <p className={`text-xs ${subText} mb-1`}>Durasi Kontrak</p>
                  <p className="text-base font-semibold">{selectedDetail.duration} Hari</p>
                </div>
                <div>
                  <p className={`text-xs ${subText} mb-1`}>Profit Harian</p>
                  <p className="text-base font-bold text-[#D4AF7C]">{formatRp(selectedDetail.dailyProfit)}</p>
                </div>
                <div className={`col-span-2 pt-3 border-t ${borderColor} mt-1`}>
                  <p className={`text-xs ${subText} mb-1`}>Minimal Investasi / Modal</p>
                  <p className="text-lg font-bold">{formatRp(selectedDetail.minInvest)}</p>
                </div>
              </div>

              {/* Bagian Penjelasan (About) */}
              <div className="mb-8">
                <h3 className="text-base font-bold mb-3 flex items-center gap-2">
                  <PieChart className="w-4 h-4 text-[#D4AF7C]" /> Tentang Produk Ini
                </h3>
                <p className={`text-sm ${subText} leading-relaxed text-justify`}>
                  {selectedDetail.about}
                </p>
              </div>

              {/* Bagian Cara Kerja */}
              <div className="mb-6">
                <h3 className="text-base font-bold mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#D4AF7C]" /> Cara Kerja (Transparansi)
                </h3>
                <div className="flex flex-col gap-4 relative before:absolute before:left-2.75 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#D4AF7C]/30">
                  {selectedDetail.howItWorks.map((step: string, idx: number) => (
                    <div key={idx} className="flex gap-4 relative">
                      <div className={`w-6 h-6 rounded-full bg-[#D4AF7C] text-[#0F172A] flex items-center justify-center font-bold text-xs shrink-0 z-10 border-4 ${themeBg}`}>
                        {idx + 1}
                      </div>
                      <p className={`text-sm ${subText} pt-0.5`}>{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tombol Eksekusi Mengambang (Fixed Bottom) */}
            <div className={`fixed bottom-16 sm:absolute sm:bottom-0 left-0 right-0 sm:max-w-md sm:mx-auto px-6 py-4 bg-linear-to-t ${isDarkMode ? 'from-[#0F172A] via-[#0F172A]' : 'from-white via-white'} to-transparent z-20`}>
              <button 
                onClick={() => setSelectedProduct(selectedDetail)}
                className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#D4AF7C]/20"
              >
                Mulai Investasi Sekarang
              </button>
            </div>
          </div>
        );

      // 3. INI DIA TAB PORTOFOLIO YANG UDAH GUA UBAH JADI TARIK DATABASE LOKAL
      case 'portfolio':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 px-6 mt-2">
            <h2 className="text-xl font-bold mb-4">Riwayat Transaksi</h2>
            <div className="flex flex-col gap-3 pb-6">
              
              {historyData.length === 0 ? (
                <div className={`${cardBg} border ${borderColor} p-8 rounded-2xl text-center shadow-sm`}>
                  <div className={`w-16 h-16 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <span className="text-slate-400 text-2xl">📝</span>
                  </div>
                  <p className={`${subText} font-medium`}>Belum ada transaksi</p>
                </div>
              ) : (
                historyData.map((trx, index) => (
                  <div key={index} className={`flex justify-between items-center ${cardBg} border ${borderColor} p-4 rounded-xl`}>
                    <div className="flex flex-col">
                      <span className={`font-bold text-lg ${themeText}`}>
                        Rp {parseInt(trx.nominal).toLocaleString('id-ID')}
                      </span>
                      <span className={`text-xs mt-1 ${subText}`}>
                        {trx.metode.toUpperCase()} • {trx.reference_id}
                      </span>
                    </div>
                    <div>
                      {trx.status.toLowerCase() === 'pending' && <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">Menunggu</span>}
                      {trx.status.toLowerCase() === 'success' && <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold">Sukses</span>}
                      {trx.status.toLowerCase() === 'failed' && <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">Gagal</span>}
                    </div>
                  </div>
                ))
              )}
              
            </div>
          </div>
        );

      case 'referral':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 px-6 mt-2">
            <h2 className="text-xl font-bold mb-4">Ajak Teman</h2>
            <div className={`${cardBg} border ${borderColor} p-6 rounded-2xl text-center flex flex-col items-center`}>
              <div className="w-16 h-16 bg-[#D4AF7C]/10 rounded-full flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-[#D4AF7C]" />
              </div>
              <h3 className="text-lg font-bold mb-2">Dapatkan Bonus Tunai</h3>
              <p className={`text-sm ${subText} mb-6`}>Bagikan kode undangan Anda dan dapatkan komisi untuk setiap investasi teman.</p>
              
              <div className={`w-full flex items-center justify-between ${isDarkMode ? 'bg-[#0F172A]' : 'bg-slate-100'} p-3 rounded-xl border ${borderColor}`}>
                <span className="font-mono font-bold tracking-widest pl-2 uppercase">
                  {userData ? userData.extplayer : 'LOADING...'}
                </span>
                <button className="bg-[#D4AF7C] p-2 rounded-lg text-[#0F172A] hover:bg-[#c29b62] transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 px-6 mt-2">
            <div className={`flex items-center gap-4 mb-8 ${cardBg} p-4 rounded-2xl border ${borderColor}`}>
              <div className="w-14 h-14 rounded-full bg-slate-700 flex items-center justify-center border-2 border-[#D4AF7C]">
                <User className="w-6 h-6 text-slate-300" />
              </div>
             <div>
                <h2 className="text-lg font-bold">{userData ? userData.username : 'Loading...'}</h2>
                <p className={`text-xs ${subText}`}>Level: {userData ? userData.level : 'Member'}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className={`flex justify-between items-center ${cardBg} border ${borderColor} p-4 rounded-xl transition-colors`}>
                <div className="flex items-center gap-3">
                  <Palette className="w-5 h-5 text-[#D4AF7C]" />
                  <span className="text-sm font-semibold">Tema Aplikasi</span>
                </div>
                
                <label className="relative inline-flex items-center cursor-pointer scale-75 origin-right">
                  <input 
                    className="sr-only peer" 
                    type="checkbox" 
                    checked={isDarkMode}
                    onChange={() => setIsDarkMode(!isDarkMode)} 
                  />
                  <div className="w-24 h-12 rounded-full ring-0 peer duration-500 outline-none bg-gray-200 overflow-hidden before:flex before:items-center before:justify-center after:flex after:items-center after:justify-center before:content-['☀️'] before:absolute before:h-10 before:w-10 before:top-1/2 before:bg-white before:rounded-full before:left-1 before:-translate-y-1/2 before:transition-all before:duration-700 peer-checked:before:opacity-0 peer-checked:before:rotate-90 peer-checked:before:-translate-y-full shadow-lg shadow-gray-400 peer-checked:shadow-lg peer-checked:shadow-gray-700 peer-checked:bg-[#383838] after:content-['🌑'] after:absolute after:bg-[#1d1d1d] after:rounded-full after:top-1 after:right-1 after:translate-y-full after:w-10 after:h-10 after:opacity-0 after:transition-all after:duration-700 peer-checked:after:opacity-100 peer-checked:after:rotate-180 peer-checked:after:translate-y-0"></div>
                </label>
              </div>

              {[
                { id: 'bank_accounts', icon: <CreditCard className="w-5 h-5 text-[#D4AF7C]" />, label: 'Rekening Bank' },
                { id: 'security', icon: <Shield className="w-5 h-5 text-[#D4AF7C]" />, label: 'Keamanan & PIN' },
                { id: 'settings', icon: <Settings className="w-5 h-5 text-[#D4AF7C]" />, label: 'Pengaturan Akun' },
              ].map((menu, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveTab(menu.id)}
                  className={`flex justify-between items-center ${cardBg} hover:opacity-80 border ${borderColor} p-4 rounded-xl transition-colors w-full`}
                >
                  <div className="flex items-center gap-3">
                    {menu.icon}
                    <span className="text-sm font-semibold">{menu.label}</span>
                  </div>
                  <ChevronRight className={`w-5 h-5 ${subText}`} />
                </button>
              ))}
            </div>

            <button 
              onClick={() => setShowLogoutConfirm(true)}
              className="w-full flex items-center justify-center gap-2 mt-8 py-4 text-red-500 font-bold text-sm bg-red-500/10 hover:bg-red-500/20 rounded-xl transition-colors"
            >
              <LogOut className="w-4 h-4" /> Keluar Akun
            </button>
          </div>
        );

      case 'bank_accounts':
        return (
          <div className="animate-in slide-in-from-right-8 duration-300 px-6 mt-2">
            <div className="flex items-center gap-4 mb-6">
              <button 
                onClick={() => {
                  if(isEditingBank) setIsEditingBank(false); // Kalau lagi ngedit, tombol back ngebatalin edit
                  else setActiveTab('profile'); // Kalau nggak, balik ke profil
                }} 
                className={`p-2 rounded-xl ${cardBg} border ${borderColor} hover:opacity-70 transition-opacity`}
              >
                <ChevronRight className={`w-5 h-5 rotate-180 ${themeText}`} />
              </button>
              <h2 className="text-xl font-bold">{isEditingBank ? 'Ubah Rekening' : 'Rekening Bank'}</h2>
            </div>
            
            <p className={`text-xs ${subText} mb-4`}>Rekening untuk penarikan dana (Withdraw)</p>
            
            {/* TAMPILAN JIKA SEDANG MODE EDIT */}
            {isEditingBank ? (
              <div className="space-y-4 animate-in fade-in duration-300">
                <select 
                  value={bankForm.nama_bank}
                  onChange={(e) => setBankForm({...bankForm, nama_bank: e.target.value})}
                  className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors`}
                >
                  <option value="" disabled>-- Pilih Bank / E-Wallet --</option>
                  <option value="BCA">Bank BCA</option>
                  <option value="BNI">Bank BNI</option>
                  <option value="MANDIRI">Bank Mandiri</option>
                  <option value="BRI">Bank BRI</option>
                  <option value="DANA">DANA</option>
                  <option value="GOPAY">GoPay</option>
                  <option value="OVO">OVO</option>
                </select>

                <input 
                  type="text" 
                  placeholder="Nomor Rekening / No. HP" 
                  value={bankForm.no_rekening}
                  onChange={(e) => setBankForm({...bankForm, no_rekening: e.target.value})}
                  className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors`} 
                />

                <input 
                  type="text" 
                  placeholder="Nama Sesuai Rekening" 
                  value={bankForm.nama_rekening}
                  onChange={(e) => setBankForm({...bankForm, nama_rekening: e.target.value})}
                  className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors`} 
                />

                <button 
                  onClick={async () => {
                    if(!bankForm.nama_bank || !bankForm.no_rekening || !bankForm.nama_rekening) {
                      setPopupMsg("Semua kolom harus diisi!"); return;
                    }
                    try {
                      const res = await fetch('http://192.168.1.10/api_wealthly/update_bank.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          id_user: userData.id,
                          ...bankForm
                        })
                      });
                      const data = await res.json();
                      if(data.status === 'success') {
                        setPopupMsg(data.pesan);
                        fetchFreshUserData(userData.id); // Tarik data terbaru dari DB
                        setIsEditingBank(false); // Tutup form
                      } else {
                        setPopupMsg("Gagal: " + data.pesan);
                      }
                    } catch(err) {
                      setPopupMsg("Gagal menghubungi server!");
                    }
                  }}
                  className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg mt-2"
                >
                  Simpan Perubahan
                </button>
              </div>
            ) : (
              /* TAMPILAN JIKA HANYA MELIHAT DATA */
              <>
                <div className="flex flex-col gap-3 mb-6 animate-in fade-in duration-300">
                  <div className={`p-4 rounded-xl border ${borderColor} ${cardBg} flex items-center justify-between`}>
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'} rounded-lg p-2 flex items-center justify-center`}>
                        <CreditCard className={`w-6 h-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`} />
                      </div>
                      <div>
                        {/* Menampilkan data asli dari database */}
                        <p className="font-bold text-sm uppercase">{userData?.nama_bank || 'BELUM DISETEL'}</p>
                        <p className={`text-xs ${subText} mb-0.5`}>{userData?.no_rekening || '-'}</p>
                        <p className={`text-[10px] ${subText} font-medium uppercase`}>a.n {userData?.nama_rekening || '-'}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#D4AF7C] bg-[#D4AF7C]/10 px-2 py-1 rounded-md">UTAMA</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    // Isi form dengan data yang ada saat ini sebelum buka mode edit
                    setBankForm({
                      nama_bank: userData?.nama_bank || '',
                      no_rekening: userData?.no_rekening || '',
                      nama_rekening: userData?.nama_rekening || ''
                    });
                    setIsEditingBank(true);
                  }}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all border border-dashed border-[#D4AF7C] text-[#D4AF7C] hover:bg-[#D4AF7C]/10 flex items-center justify-center gap-2`}
                >
                  <Settings className="w-4 h-4" /> Ubah Data Rekening
                </button>
              </>
            )}
          </div>
        );

      case 'security':
        return (
          <div className="animate-in slide-in-from-right-8 duration-300 px-6 mt-2 relative">
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => setActiveTab('profile')} className={`p-2 rounded-xl ${cardBg} border${borderColor} hover:opacity-70 transition-opacity`}>
                <ChevronRight className={`w-5 h-5 rotate-180 ${themeText}`} />
              </button>
              <h2 className="text-xl font-bold">Keamanan & PIN</h2>
            </div>

            <div className="flex flex-col gap-3">
              {[
                { id: 'change_pin', title: 'Ubah PIN Transaksi', desc: 'PIN 6 digit untuk keamanan penarikan' },
                { id: 'change_password', title: 'Ubah Password Akun', desc: 'Password untuk login ke aplikasi' },
              ].map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => setActiveModal(item.id)}
                  className={`p-4 rounded-xl border ${borderColor}${cardBg} flex items-center justify-between cursor-pointer hover:opacity-80 transition-opacity`}
                >
                  <div>
                    <p className="font-bold text-sm mb-1">{item.title}</p>
                    <p className={`text-xs ${subText}`}>{item.desc}</p>
                  </div>
                  <ChevronRight className={`w-5 h-5 ${subText}`} />
                </div>
              ))}
              
              <div 
                onClick={() => setIsBiometricEnabled(!isBiometricEnabled)}
                className={`p-4 rounded-xl border ${borderColor} ${cardBg} flex items-center justify-between mt-2 cursor-pointer transition-opacity`}
              >
                <div>
                  <p className="font-bold text-sm mb-1">Login Biometrik (Sidik Jari)</p>
                  <p className={`text-xs ${subText}`}>Gunakan sidik jari untuk masuk</p>
                </div>
                
                <div className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 ease-in-out ${isBiometricEnabled ? 'bg-[#D4AF7C]' : (isDarkMode ? 'bg-slate-600' : 'bg-slate-300')}`}>
                  <div className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-300 ease-in-out ${isBiometricEnabled ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="animate-in slide-in-from-right-8 duration-300 px-6 mt-2 relative">
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => setActiveTab('profile')} className={`p-2 rounded-xl ${cardBg} border${borderColor} hover:opacity-70 transition-opacity`}>
                <ChevronRight className={`w-5 h-5 rotate-180 ${themeText}`} />
              </button>
              <h2 className="text-xl font-bold">Pengaturan Akun</h2>
            </div>

            <div className="flex flex-col gap-3">
              {[
                { id: 'personal_info', title: 'Informasi Pribadi', desc: 'Nama, Email, dan Nomor Telepon' },
                { id: 'notifications', title: 'Notifikasi', desc: 'Atur pemberitahuan aplikasi' },
                { id: 'help_center', title: 'Pusat Bantuan', desc: 'Hubungi Customer Service' },
                { id: 'terms', title: 'Syarat & Ketentuan', desc: 'Kebijakan privasi Wealthly Capital' },
              ].map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => {
                    setActiveModal(item.id); // Kita panggil pakai ID
                    if (item.id === 'personal_info') {
                      // Isi form otomatis dengan data saat ini
                      setProfileForm({ 
                        username: userData?.username || '', 
                        email: userData?.email || '', 
                        no_hp: userData?.no_hp || '' 
                      });
                    }
                  }}
                  className={`p-4 rounded-xl border ${borderColor} ${cardBg} flex items-center justify-between cursor-pointer hover:opacity-80 transition-opacity`}
                >
                  <div>
                    <p className="font-bold text-sm mb-1">{item.title}</p>
                    <p className={`text-xs ${subText}`}>{item.desc}</p>
                  </div>
                  <ChevronRight className={`w-5 h-5 ${subText}`} />
                </div>
              ))}
            </div>
            
            <p className={`text-center mt-8 text-xs ${subText}`}>Wealthly Capital App v1.0.0</p>
          </div>
        );

      default: return null;
    }
  };

  // ----- PASTE MULAI DARI SINI (Di atas return) -----
  const [notifikasi, setNotifikasi] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotif, setShowNotif] = useState(false);
  // State untuk form Ubah Bank
  const [isEditingBank, setIsEditingBank] = useState(false);
  const [bankForm, setBankForm] = useState({ nama_bank: '', no_rekening: '', nama_rekening: '' });
  // State untuk nyimpan data investasi
  const [activeInvestments, setActiveInvestments] = useState<any[]>([]);
  const [totalProfitInvest, setTotalProfitInvest] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedDetail, setSelectedDetail] = useState<any>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Fungsi narik data investasi aktif dari PHP
  const fetchInvestasi = async (idUser: string) => {
    try {
      const res = await fetch('http://192.168.1.10/api_wealthly/get_investasi.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_user: idUser })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setActiveInvestments(data.data);
        setTotalProfitInvest(data.total_profit_terkumpul);
      }
    } catch (error) {
      console.log("Gagal tarik data investasi", error);
    }
  };

  // Fungsi penarik notifikasi dari PHP
  const fetchNotifikasi = async (idUser: string) => {
    try {
      const res = await fetch('http://192.168.1.10/api_wealthly/get_notifikasi.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_user: idUser })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setNotifikasi(data.data);
        // Hitung notif yang is_read-nya masih 0 (atau undefined untuk data lama)
        const belumDibaca = data.data.filter((notif: any) => notif.is_read == 0 || notif.is_read === undefined).length;
        setUnreadCount(belumDibaca);
      }
    } catch (error) {
      console.log("Gagal tarik notif", error);
    }
  };

  // Otomatis panggil notif saat halaman pertama kali dibuka
  // (Pastikan lu ganti '1' dengan ID user yang lagi login kalau sistem login lu udah jalan)
  useEffect(() => {
    fetchNotifikasi('1'); // Nanti '1' diganti userData.id
  }, []);

  // Efek ini jalan otomatis saat halaman pertama dibuka
  useEffect(() => {
    // Cek apakah ada data login di memori browser
    const localUser = localStorage.getItem('user_wealthly');
    
    if (localUser) {
      const parsedUser = JSON.parse(localUser);
      setUserData(parsedUser); 
      fetchFreshUserData(parsedUser.id); 
      fetchNotifikasi(parsedUser.id); 
      
      // Tambahkan ini biar dia narik data bot aktif
      fetchInvestasi(parsedUser.id);
    } else {
      // Kalau ga ada data login, tendang balik ke halaman login!
      window.location.href = '/login'; 
    }
  }, []);

  const fetchFreshUserData = async (idUser: string) => {
    try {
      const res = await fetch('http://192.168.1.10/api_wealthly/get_user.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_user: idUser })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setUserData(data.data); // Update tampilan dengan saldo asli
        // Update juga memori browser biar sinkron
        localStorage.setItem('user_wealthly', JSON.stringify(data.data)); 
      }
    } catch (error) {
      console.log("Gagal tarik data user terbaru");
    }
  };

  return (
    <div className={`min-h-screen ${themeBg} ${themeText} font-sans selection:bg-[#D4AF7C]/30 transition-colors duration-500`}>
      <div className={`max-w-md mx-auto ${themeBg} min-h-screen relative pb-24 sm:border-x ${borderColor} sm:shadow-2xl transition-colors duration-500`}>
        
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
              {userData ? userData.username : 'Loading...'}
            </div>
          </div>
          {/* ================= LONCENG NOTIFIKASI ================= */}
          <div className="relative">
            <button 
              onClick={async () => {
                setShowNotif(!showNotif); // Buka/Tutup dropdown notif
                
                // Kalau dropdown dibuka dan ada titik merah, hilangkan titiknya & lapor ke PHP
                if (!showNotif && unreadCount > 0) {
                  setUnreadCount(0); // Titik merah langsung hilang detik itu juga
                  try {
                    await fetch('http://192.168.1.10/api_wealthly/read_notif.php', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ id_user: userData.id })
                    });
                  } catch (e) {
                    console.log("Gagal update status baca");
                  }
                }
              }}
              className={`relative p-2 rounded-full ${isDarkMode ? 'bg-slate-800/50 hover:bg-slate-800' : 'bg-slate-100 hover:bg-slate-200'} transition-colors border ${borderColor}`}
            >
              <Bell className={`w-5 h-5 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`} />
              
              {/* Indikator Angka Merah */}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border border-[#0F172A]">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* KOTAK DROPDOWN NOTIF */}
            {showNotif && (
              <div className={`absolute right-0 mt-3 w-72 md:w-80 rounded-2xl shadow-2xl border ${borderColor} ${isDarkMode ? 'bg-slate-800' : 'bg-white'} z-50 overflow-hidden animate-in fade-in zoom-in duration-200`}>
                <div className={`p-4 border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'} flex justify-between items-center`}>
                  <h3 className="font-bold text-[#D4AF7C]">Notifikasi</h3>
                </div>
                
                <div className="max-h-72 overflow-y-auto">
                  {notifikasi.length > 0 ? (
                    notifikasi.map((notif, idx) => (
                      <div key={idx} className={`p-4 border-b ${isDarkMode ? 'border-slate-700/50 hover:bg-slate-700/50' : 'border-slate-100 hover:bg-slate-50'} transition-colors cursor-pointer ${notif.is_read == 0 ? (isDarkMode ? 'bg-slate-700/30' : 'bg-slate-50') : ''}`}>
                        <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'} mb-1 flex items-center gap-2`}>
                          {notif.is_read == 0 && <span className="w-1.5 h-1.5 bg-[#D4AF7C] rounded-full"></span>}
                          {notif.judul}
                        </h4>
                        <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{notif.pesan}</p>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-slate-500 text-sm">
                      Belum ada pemberitahuan
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          {/* ======================================================= */}
        </header>

        <main>{renderContent()}</main>

        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className={`w-full max-w-sm rounded-2xl ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border shadow-2xl p-6 relative animate-in zoom-in-95 duration-200`}>
              
              {/* Tombol Close */}
              <button onClick={() => { setActiveModal(null); setSecurityForm({oldPass:'', newPass:'', pin:'', passConfirm:''}); }} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 font-bold">✕</button>

              <h3 className="text-lg font-bold mb-4 text-center">
                {activeModal === 'change_pin' ? 'Setel PIN Transaksi' : 
                 activeModal === 'change_password' ? 'Ubah Password' : 
                 activeModal === 'personal_info' ? 'Informasi Pribadi' :
                 activeModal === 'notifications' ? 'Pengaturan Notifikasi' :
                 activeModal === 'help_center' ? 'Pusat Bantuan' :
                 activeModal === 'terms' ? 'Syarat & Ketentuan' : activeModal}
              </h3>
              
              {/* FORM GANTI PASSWORD */}
              {activeModal === 'change_password' && (
                <div className="flex flex-col gap-3 mb-6">
                  <input type="password" placeholder="Password Lama" value={securityForm.oldPass} onChange={(e) => setSecurityForm({...securityForm, oldPass: e.target.value})} className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] text-sm`} />
                  <input type="password" placeholder="Password Baru" value={securityForm.newPass} onChange={(e) => setSecurityForm({...securityForm, newPass: e.target.value})} className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] text-sm`} />
                </div>
              )}

              {/* ================= 4 MENU PENGATURAN BARU ================= */}
              
              {/* 1. INFORMASI PRIBADI */}
              {activeModal === 'personal_info' && (
                <div className="flex flex-col gap-3 mb-2">
                  <input type="text" placeholder="Username" value={profileForm.username} onChange={(e) => setProfileForm({...profileForm, username: e.target.value})} className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none text-sm`} />
                  <input type="email" placeholder="Alamat Email" value={profileForm.email} onChange={(e) => setProfileForm({...profileForm, email: e.target.value})} className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none text-sm`} />
                  <input type="number" placeholder="Nomor WhatsApp" value={profileForm.no_hp} onChange={(e) => setProfileForm({...profileForm, no_hp: e.target.value})} className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none text-sm`} />
                  
                  <button 
                    onClick={async () => {
                      try {
                        const res = await fetch('http://192.168.1.10/api_wealthly/update_profile.php', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ id_user: userData.id, ...profileForm })
                        });
                        const data = await res.json();
                        if(data.status === 'success') {
                          setPopupMsg(data.pesan);
                          fetchFreshUserData(userData.id); // Refresh data UI
                          setActiveModal(null);
                        }
                      } catch(e) { setPopupMsg("Gagal update profil!"); }
                    }}
                    className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3 rounded-xl font-bold text-sm transition-all mt-2"
                  >
                    Simpan Profil
                  </button>
                </div>
              )}

              {/* 2. NOTIFIKASI */}
              {activeModal === 'notifications' && (
                <div className="flex flex-col gap-4 mb-4">
                  <div className="flex justify-between items-center p-2">
                    <span className="text-sm font-semibold">Notifikasi Aplikasi (Push)</span>
                    <div className="w-10 h-5 bg-[#D4AF7C] rounded-full flex items-center p-0.5 justify-end cursor-pointer"><div className="w-4 h-4 bg-white rounded-full shadow-sm"></div></div>
                  </div>
                  <div className="flex justify-between items-center p-2">
                    <span className="text-sm font-semibold">Notifikasi Email Promosi</span>
                    <div className="w-10 h-5 bg-slate-600 rounded-full flex items-center p-0.5 justify-start cursor-pointer"><div className="w-4 h-4 bg-white rounded-full shadow-sm"></div></div>
                  </div>
                  <p className={`text-xs text-center mt-2 ${subText}`}>Pengaturan preferensi disimpan secara lokal.</p>
                </div>
              )}

              {/* 3. PUSAT BANTUAN */}
              {activeModal === 'help_center' && (
                <div className="flex flex-col gap-3 mb-2">
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className={`flex items-center gap-3 p-4 border ${borderColor} ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'} rounded-xl transition-colors`}>
                    <span className="text-2xl">💬</span>
                    <div>
                      <p className="font-bold text-sm">Chat WhatsApp CS</p>
                      <p className={`text-xs ${subText}`}>Balasan instan 24/7 (Online)</p>
                    </div>
                  </a>
                  <a href="mailto:support@wealthly.com" className={`flex items-center gap-3 p-4 border ${borderColor} ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'} rounded-xl transition-colors`}>
                    <span className="text-2xl">📧</span>
                    <div>
                      <p className="font-bold text-sm">Email Support</p>
                      <p className={`text-xs ${subText}`}>support@wealthly.com</p>
                    </div>
                  </a>
                </div>
              )}

              {/* 4. SYARAT & KETENTUAN */}
              {activeModal === 'terms' && (
                <div className={`max-h-60 overflow-y-auto text-xs ${subText} space-y-3 mb-2 p-4 border ${borderColor} ${isDarkMode ? 'bg-slate-800/50' : 'bg-slate-50'} rounded-xl`}>
                  <p className={`font-bold ${themeText}`}>1. Ketentuan Layanan</p>
                  <p>Dengan menggunakan aplikasi Wealthly, Anda menyetujui bahwa semua risiko investasi ditanggung sepenuhnya oleh pengguna.</p>
                  <p className={`font-bold ${themeText}`}>2. Penarikan Dana (Withdraw)</p>
                  <p>Proses penarikan dana membutuhkan waktu penyelesaian maksimal 1x24 jam pada hari kerja operasional.</p>
                  <p className={`font-bold ${themeText}`}>3. Keamanan Akun</p>
                  <p>Pengguna wajib menjaga kerahasiaan Password dan PIN Transaksi. Kami tidak bertanggung jawab atas kerugian finansial akibat kelalaian pembagian akses.</p>
                </div>
              )}
              {/* ======================================================== */}

              {/* FORM SETEL PIN */}
              {activeModal === 'change_pin' && (
                <div className="flex flex-col gap-3 mb-6">
                  <p className={`text-xs ${subText} mb-2 text-center`}>Masukkan password akun Anda untuk konfirmasi keamanan, lalu buat PIN 6 angka baru.</p>
                  <input type="password" placeholder="Password Akun" value={securityForm.passConfirm} onChange={(e) => setSecurityForm({...securityForm, passConfirm: e.target.value})} className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] text-sm`} />
                  <input type="password" placeholder="" maxLength={6} value={securityForm.pin} onChange={(e) => setSecurityForm({...securityForm, pin: e.target.value.replace(/\D/g, '')})} className={`w-full ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] text-center tracking-[1em] font-bold text-xl`} />
                </div>
              )}
              
              {/* Sembunyikan tombol ini kalau lagi buka 4 menu pengaturan */}
              {(activeModal === 'change_pin' || activeModal === 'change_password') && (
                <button 
                  onClick={async () => { /* Kodingan onClick lu yang tadi */ }}
                  className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg"
                >
                  Simpan Keamanan
                </button>
              )}
            </div>
          </div>
        )}

        <nav className={`fixed bottom-0 left-0 right-0 sm:absolute sm:bottom-0 ${navBg} backdrop-blur-md border-t ${borderColor} px-6 py-4 flex justify-between items-center z-10 sm:max-w-md sm:mx-auto pb-6 sm:pb-4 transition-colors duration-500`}>
          {[
            { id: 'home', icon: <Home className="w-6 h-6" />, label: 'Beranda' },
            { id: 'invest', icon: <PieChart className="w-6 h-6" />, label: 'Invest' },
            { id: 'portfolio', icon: <Wallet className="w-6 h-6" />, label: 'Portofolio' },
            { id: 'referral', icon: <Users className="w-6 h-6" />, label: 'Referral' },
            { id: 'profile', icon: <User className="w-6 h-6" />, label: 'Profil' },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 transition-colors duration-300 ${activeTab === item.id ? 'text-[#D4AF7C] scale-110' : `${subText} hover:${themeText}`}`}
            >
              {item.icon}
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {popupMsg && (
        <div className="fixed inset-0 [z-99] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-xs transform transition-all animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <span className="text-red-500 text-2xl font-black">!</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Perhatian</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                {popupMsg}
              </p>
              <button 
                onClick={() => setPopupMsg(null)}
                className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3 rounded-xl font-bold text-sm transition-all shadow-md"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POP-UP KONFIRMASI KELUAR AKUN */}
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className={`w-full max-w-xs p-6 rounded-2xl ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200`}>
              
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4 border border-red-500/30">
                <LogOut className="w-8 h-8 text-red-500 ml-1" />
              </div>
              
              <h3 className="text-lg font-bold mb-2">Keluar Akun?</h3>
              <p className={`text-sm mb-6 ${subText}`}>
                Sesi Anda akan diakhiri dan Anda harus login kembali untuk masuk ke aplikasi.
              </p>

              <div className="flex w-full gap-3">
                <button 
                  onClick={() => setShowLogoutConfirm(false)}
                  className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all border ${borderColor} ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}
                >
                  Batal
                </button>
                <button 
                  onClick={() => {
                    localStorage.removeItem('user_wealthly');
                    window.location.href = '/login';
                  }}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-red-500/20"
                >
                  Ya, Keluar
                </button>
              </div>
            </div>
          </div>
        )}

      {/* POP-UP KONFIRMASI PEMBELIAN INVESTASI */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className={`w-full max-w-xs p-6 rounded-2xl ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200`}>
              
              <div className="w-16 h-16 rounded-full bg-[#D4AF7C]/10 flex items-center justify-center mb-4 border border-[#D4AF7C]/30">
                <PieChart className="w-8 h-8 text-[#D4AF7C]" />
              </div>
              
              <h3 className="text-lg font-bold mb-2">Konfirmasi Pembelian</h3>
              <p className={`text-sm mb-6 ${subText}`}>
                Aktifkan paket <span className={`font-bold ${themeText}`}>{selectedProduct.title}</span> dengan modal <span className="font-bold text-[#D4AF7C]">{formatRp(selectedProduct.minInvest)}</span>?
              </p>

              <div className="flex w-full gap-3">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all border ${borderColor} ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}
                >
                  Batal
                </button>
                <button 
                  onClick={async () => {
                    const productToBuy = selectedProduct;
                    setSelectedProduct(null); // Tutup modal dulu biar smooth
                    
                    if (parseInt(userData?.saldo || 0) < productToBuy.minInvest) {
                      setPopupMsg("Saldo Anda tidak mencukupi! Silakan deposit dana terlebih dahulu.");
                      return;
                    }

                    try {
                      const res = await fetch('http://192.168.1.10/api_wealthly/buy_invest.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          id_user: userData.id,
                          id_produk: productToBuy.id,
                          nama_produk: productToBuy.title,
                          nominal: productToBuy.minInvest,
                          profit_harian: productToBuy.dailyProfit,
                          durasi_hari: productToBuy.duration
                        })
                      });
                      
                      const data = await res.json();
                      if (data.status === 'success') {
                        setPopupMsg(data.pesan);
                        fetchFreshUserData(userData.id); 
                        fetchRiwayat(); 
                        fetchNotifikasi(userData.id); 
                        fetchInvestasi(userData.id); // Biar kotak paket aktif di beranda nambah
                        setActiveTab('home'); 
                      } else {
                        setPopupMsg(data.pesan);
                      }
                    } catch (e) {
                      setPopupMsg("Gagal menghubungi server XAMPP!");
                    }
                  }}
                  className="flex-1 bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3 rounded-xl font-bold text-sm transition-all shadow-lg"
                >
                  Ya, Aktifkan
                </button>
              </div>
            </div>
          </div>
        )}

    </div>
  );
}