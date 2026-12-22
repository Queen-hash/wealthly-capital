'use client';
import React, { useEffect, useRef } from 'react';
import Ikon from '../ui/Ikon';
import Tombol from '../ui/Tombol';

interface AlertModalProps {
  popupMsg: string | null;
  setPopupMsg: (msg: string | null) => void;
}

export default function AlertModal({ popupMsg, setPopupMsg }: AlertModalProps) {
  const asalFokus = useRef<Element | null>(null);

  useEffect(() => {
    if (!popupMsg) return;
    asalFokus.current = document.activeElement;

    const saatTekanTombol = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setPopupMsg(null);
      }
    };

    document.addEventListener('keydown', saatTekanTombol);
    return () => {
      document.removeEventListener('keydown', saatTekanTombol);
      const asal = asalFokus.current as HTMLElement | null;
      asal?.focus?.();
    };
  }, [popupMsg, setPopupMsg]);

  if (!popupMsg) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-tirai/75 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="judul-pemberitahuan"
        aria-describedby="isi-pemberitahuan"
        className="w-full max-w-xs rounded-2xl border border-line bg-surface p-5 text-fg"
      >
        <div className="flex flex-col items-center text-center">
          <span className="grid h-12 w-12 place-items-center rounded-xl border border-gold-kuat/35 bg-gold-kuat/10 text-gold-kuat">
            <Ikon nama="info" className="h-6 w-6" />
          </span>
          <h3 id="judul-pemberitahuan" className="mt-3 font-display text-[22px] leading-tight text-fg">
            Pemberitahuan
          </h3>
          <p id="isi-pemberitahuan" className="mt-2 text-[13px] leading-relaxed text-fg-muted">
            {popupMsg}
          </p>
          <Tombol type="button" penuh autoFocus onClick={() => setPopupMsg(null)} className="mt-5">
            Mengerti
          </Tombol>
        </div>
      </div>
    </div>
  );
}
