'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation'; // Buat mindahin halaman otomatis
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  
  const [popupMsg, setPopupMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch('http://192.168.1.10/api_wealthly/login.php', {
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
        // Simpan data profil user ke penyimpanan browser (Local Storage)
        localStorage.setItem('user_wealthly', JSON.stringify(data.data));
        
        setPopupMsg("Login Berhasil! Mengalihkan...");
        
        // Jeda 1.5 detik, lalu lempar user ke halaman utama (Dashboard)
        setTimeout(() => {
          router.push('/'); // Sesuaikan '/' dengan URL dashboard/home lu
        }, 1500);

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
      <div className="w-full max-w-sm bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-2xl animate-in zoom-in duration-300">
        
        <div className="text-center mb-8">
          <h1 className="text-2xl font-black text-[#D4AF7C] mb-2">Welcome Back!</h1>
          <p className="text-slate-400 text-sm">Masuk ke akun Wealthly Anda</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input 
              type="text" name="username" placeholder="Username" required
              value={formData.username} onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors"
            />
          </div>
          <div>
            <input 
              type="password" name="password" placeholder="Password" required
              value={formData.password} onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl outline-none focus:border-[#D4AF7C] transition-colors"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#D4AF7C] hover:bg-[#c29b62] text-[#0F172A] font-bold py-3 rounded-xl transition-colors mt-4 disabled:opacity-50"
          >
            {isLoading ? 'Mengecek Data...' : 'Masuk Sekarang'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-400">
          Belum punya akun?{' '}
          <Link href="/register" className="text-[#D4AF7C] font-bold hover:underline">
            Daftar di sini
          </Link>
        </div>

      </div>

      {/* Popup Notifikasi */}
      {popupMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-800 border border-[#D4AF7C] p-6 rounded-2xl max-w-sm w-full text-center shadow-2xl">
            <p className="text-white font-medium mb-6">{popupMsg}</p>
            {/* Tombol tutup hanya muncul kalau error, kalau sukses biar otomatis redirect */}
            {!popupMsg.includes("Berhasil") && (
              <button 
                onClick={() => setPopupMsg(null)}
                className="bg-[#D4AF7C] text-[#0F172A] px-6 py-2 rounded-lg font-bold w-full"
              >
                Tutup
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}