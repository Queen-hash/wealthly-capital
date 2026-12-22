'use client';
import React from 'react';
import Ikon from './Ikon';

// Tombol dengan empat gaya. Bentuk dan gerak sama di semua layar.
type Variasi = 'utama' | 'kedua' | 'halus' | 'bahaya';

const GAYA: Record<Variasi, string> = {
  utama:
    'bg-gold text-gold-fg hover:bg-gold-strong shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_12px_24px_-20px_rgba(212,175,124,0.75)]',
  kedua: 'border border-line bg-surface text-fg hover:border-gold/45 hover:bg-surface-2',
  halus: 'text-fg-muted hover:text-fg',
  bahaya: 'border border-danger/35 bg-danger/10 text-danger hover:bg-danger/20',
};

interface TombolProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variasi?: Variasi;
  memuat?: boolean;
  penuh?: boolean;
}

export default function Tombol({
  variasi = 'utama',
  memuat = false,
  penuh = false,
  className = '',
  children,
  disabled,
  ...sisa
}: TombolProps) {
  return (
    <button
      {...sisa}
      disabled={disabled || memuat}
      className={[
        'inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5',
        'text-[15px] font-semibold tracking-tight',
        'transition-[background-color,border-color,box-shadow,transform] duration-200 active:scale-[0.99]',
        'disabled:pointer-events-none disabled:opacity-55',
        GAYA[variasi],
        penuh ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {memuat && <Ikon nama="circle-notch" className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
