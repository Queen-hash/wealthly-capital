'use client';
import { useState } from 'react';

export default function Register() {
  const [step, setStep] = useState(1); // State untuk mengatur halaman 1 atau 2
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    nama_lengkap: '',
    email: '',
    no_hp: '',
    refferal: '',
    // Data Bank
    nama_bank: '',
    nama_rekening: '',
    no_rekening: ''
  });
  
  const [popupMsg, setPopupMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Fungsi untuk pindah ke step 2
  const handleLanjutkan = (e: React.FormEvent) => {
    e.preventDefault();
    // Validasi singkat step 1
    if(!formData.username || !formData.email || !formData.password || !formData.nama_lengkap || !formData.no_hp) {
      setPopupMsg("Harap isi semua kolom wajib di Data Akun!");
      return;
    }
    setStep(2);
  };

  // Fungsi untuk submit semua data ke PHP
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if(!formData.nama_bank || !formData.nama_rekening || !formData.no_rekening) {
      setPopupMsg("Data bank tidak boleh kosong boss!");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('http://192.168.1.10/api_wealthly/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const textRes = await res.text();
      let data;
      try {
        data = JSON.parse(textRes);
      } catch (err) {
        setPopupMsg("PHP Error boss! Cek console.");
        setIsLoading(false);
        return;
      }

      if (data.status === 'success') {
        setPopupMsg(`Pendaftaran Sukses! Kode referral Anda: ${data.extplayer}`);
        // Reset form dan balik ke step 1
        setFormData({ username: '', password: '', nama_lengkap: '', email: '', no_hp: '', refferal: '', nama_bank: '', nama_rekening: '', no_rekening: '' });
        setStep(1);
      } else {
        setPopupMsg(`${data.pesan}`);
      }
    } catch (error) {
      setPopupMsg("Server XAMPP mati atau error koneksi.");
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-2xl animate-in zoom-in duration-300 relative overflow-hidden">

        <div className="text-center mb-6">
          <h1 className="text-2xl font-black text-[#D4AF7C] mb-1">
            {step === 1 ? 'Data Akun' : 'Pengaturan Bank'}
          </h1>
          <p className="text-slate-400 text-sm">
            {step === 1 ? 'Lengkapi data diri Anda' : 'Tujuan penarikan dana (Withdraw)'}
          </p>
        </div>

        {/* STEP 1: FORM AKUN */}
        {step === 1 && (
          <form onSubmit={handleLanjutkan} className="space-y-4 animate-in slide-in-from-left duration-300">
            <input type="text" name="username" placeholder="Username" required value={formData.username} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors" />
            <input type="email" name="email" placeholder="Alamat Email" required value={formData.email} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors" />
            <input type="password" name="password" placeholder="Password" required value={formData.password} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors" />
            <input type="text" name="nama_lengkap" placeholder="Nama Lengkap" required value={formData.nama_lengkap} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors" />
            <input type="text" name="no_hp" placeholder="Nomor Telepon" required value={formData.no_hp} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors" />
            <input type="text" name="refferal" placeholder="Kode Referral (Opsional)" value={formData.refferal} onChange={handleChange} className="w-full bg-slate-800 border border-[#D4AF7C]/30 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors placeholder:text-[#D4AF7C]/50" />
            
            <button type="submit" className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] font-bold py-3 rounded-xl transition-colors mt-6">
              Lanjutkan
            </button>
          </form>
        )}

        {/* STEP 2: FORM BANK */}
        {step === 2 && (
          <form onSubmit={handleRegister} className="space-y-4 animate-in slide-in-from-right duration-300">
            <select name="nama_bank" required value={formData.nama_bank} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors appearance-none">
              <option value="" disabled>-- Pilih Akun Bank / E-Wallet --</option>
              <option value="BCA">Bank BCA</option>
              <option value="BNI">Bank BNI</option>
              <option value="MANDIRI">Bank Mandiri</option>
              <option value="BRI">Bank BRI</option>
              <option value="DANA">DANA</option>
              <option value="GOPAY">GoPay</option>
              <option value="OVO">OVO</option>
            </select>
            <input type="text" name="nama_rekening" placeholder="Nama Sesuai Rekening/Aplikasi" required value={formData.nama_rekening} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors" />
            <input type="text" name="no_rekening" placeholder="Nomor Rekening / No. HP" required value={formData.no_rekening} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors" />
            
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl transition-colors">
                Kembali
              </button>
              <button type="submit" disabled={isLoading} className="w-2/3 bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] font-bold py-3 rounded-xl transition-colors disabled:opacity-50">
                {isLoading ? 'Loading...' : 'Selesaikan Pendaftaran'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Popup Notifikasi */}
      {popupMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-800 border border-[#D4AF7C] p-6 rounded-2xl max-w-sm w-full text-center shadow-2xl">
            <p className="text-white font-medium mb-6">{popupMsg}</p>
            <button onClick={() => setPopupMsg(null)} className="bg-[#D4AF7C] text-[#0F172A] px-6 py-2 rounded-lg font-bold w-full">
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}