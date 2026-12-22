import React, { useState } from 'react';
import { PieChart } from 'lucide-react';
import { apiFetch } from '../../lib/apiClient';

export interface InvestmentProduct {
  id: string | number;
  title: string;
  minInvest: number;
  dailyProfit: number;
  duration: number;
  [key: string]: unknown;
}

export interface UserData {
  id: string;
  saldo?: number | string;
  [key: string]: unknown;
}

interface InvestConfirmModalProps {
  selectedProduct: InvestmentProduct | null;
  setSelectedProduct: (val: InvestmentProduct | null) => void;
  userData: UserData | null;
  isDarkMode: boolean;
  themeText: string;
  borderColor: string;
  subText: string;
  setPopupMsg: (msg: string | null) => void;
  fetchFreshUserData: (idUser: string, authToken: string) => void;
  fetchRiwayat: (idUser: string, authToken: string) => void;
  fetchNotifikasi: (idUser: string, authToken: string) => void;
  fetchInvestasi: (idUser: string, authToken: string) => void;
  setActiveTab: (tab: string) => void;
  formatRp: (angka: number) => string;
}

export default function InvestConfirmModal({
  selectedProduct, setSelectedProduct, userData, isDarkMode, themeText,
  borderColor, subText, setPopupMsg, fetchFreshUserData, fetchRiwayat,
  fetchNotifikasi, fetchInvestasi, setActiveTab, formatRp
}: InvestConfirmModalProps) {
  const [pin, setPin] = useState('');

  if (!selectedProduct) return null;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 animate-in fade-in duration-200">
      <div className={`w-full max-w-xs p-6 rounded-2xl ${isDarkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} border shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200`}>
        <div className="w-16 h-16 rounded-full bg-[#D4AF7C]/10 flex items-center justify-center mb-4 border border-[#D4AF7C]/30">
          <PieChart className="w-8 h-8 text-[#D4AF7C]" />
        </div>
        <h3 className="text-lg font-bold mb-2">Konfirmasi Pembelian</h3>
        <p className={`text-sm mb-4 ${subText}`}>
          Aktifkan paket <span className={`font-bold ${themeText}`}>{selectedProduct.title}</span> dengan modal <span className="font-bold text-[#D4AF7C]">{formatRp(selectedProduct.minInvest)}</span>?
        </p>
        <input
          type="password"
          inputMode="numeric"
          maxLength={6}
          placeholder="PIN Transaksi (6 angka)"
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
          className={`w-full mb-6 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'} border ${borderColor} ${themeText} px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] text-center tracking-[0.4em] font-bold`}
        />
        <div className="flex w-full gap-3">
          <button 
            onClick={() => { setPin(''); setSelectedProduct(null); }}
            className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all border ${borderColor} ${isDarkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-100'}`}
          >Batal</button>
          <button 
            onClick={async () => {
              const productToBuy = selectedProduct;
              if (parseInt(String(userData?.saldo || 0), 10) < productToBuy.minInvest) {
                setPopupMsg("Saldo Anda tidak mencukupi! Silakan deposit dana terlebih dahulu.");
                return;
              }
              if (pin.length !== 6) {
                setPopupMsg("Masukkan PIN transaksi 6 angka.");
                return;
              }
              setSelectedProduct(null);
              setPin('');
              try {
                const data = await apiFetch('/buy_invest.php', {
                  token: String(userData?.auth_token || ''),
                  body: {
                    id_user: userData?.id,
                    auth_token: userData?.auth_token,
                    pin: pin,
                    id_produk: productToBuy.id,
                    nama_produk: productToBuy.title,
                    nominal: productToBuy.minInvest,
                    profit_harian: productToBuy.dailyProfit,
                    durasi_hari: productToBuy.duration
                  }
                });
                if (data.status === 'success') {
                  setPopupMsg(data.pesan);
                  if (userData?.id) {
                    const token = String(userData?.auth_token || '');
                    fetchFreshUserData(userData.id, token); 
                    fetchRiwayat(userData.id, token);
                    fetchNotifikasi(userData.id, token); 
                    fetchInvestasi(userData.id, token);
                  }
                  setActiveTab('home'); 
                } else {
                  setPopupMsg(data.pesan);
                }
              } catch { setPopupMsg("Gagal menghubungi server Wealthly!"); }
            }}
            className="flex-1 bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] py-3 rounded-xl font-bold text-sm transition-all shadow-lg"
          >Ya, Aktifkan</button>
        </div>
      </div>
    </div>
  );
}