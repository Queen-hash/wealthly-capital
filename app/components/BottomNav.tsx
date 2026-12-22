import React, { memo } from 'react';
import { Home, Wallet, PieChart, Users, User } from 'lucide-react';

/*
  Navigasi bawah.
  Warna memakai token tema, jadi ikut tema gelap dan terang tanpa kelas terpisah.
  Tab aktif ditandai garis emas di atas ikon, bukan hanya warna.
*/

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TAB = [
  { id: 'home', ikon: Home, label: 'Beranda' },
  { id: 'invest', ikon: Wallet, label: 'Invest' },
  { id: 'portfolio', ikon: PieChart, label: 'Portofolio' },
  { id: 'referral', ikon: Users, label: 'Jaringan' },
  { id: 'profile', ikon: User, label: 'Profil' },
];

function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 z-40 w-full max-w-md mx-auto rounded-t-2xl border-t border-line bg-surface px-3 pb-safe pt-1.5 shadow-[0_-14px_30px_-24px_rgba(7,12,22,0.8)]"
    >
      <div className="flex items-stretch justify-between">
        {TAB.map((tab) => {
          const Ikon = tab.ikon;
          const aktif = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-current={aktif ? 'page' : undefined}
              className="group relative flex min-h-[52px] flex-1 flex-col items-center justify-center gap-1 rounded-lg px-1 pb-1.5 pt-2"
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 h-[3px] w-6 rounded-full transition-colors ${
                  aktif ? 'bg-gold-kuat' : 'bg-transparent'
                }`}
              />
              <Ikon
                className={`h-[22px] w-[22px] transition-colors ${
                  aktif ? 'text-gold-kuat' : 'text-fg-muted group-hover:text-fg'
                }`}
                aria-hidden="true"
              />
              <span
                className={`text-[11px] font-medium transition-colors ${
                  aktif ? 'text-gold-kuat' : 'text-fg-muted group-hover:text-fg'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default memo(BottomNav);
