'use client';
import React, { useEffect, useRef } from 'react';
import Ikon from '../ui/Ikon';
import type { Berita } from '../../lib/berita';

interface BeritaModalProps {
  berita: Berita | null;
  onTutup: () => void;
}

export default function BeritaModal({ berita, onTutup }: BeritaModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const tombolTutupRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!berita) return;
    const asalFokus = document.activeElement as HTMLElement | null;
    const gambar = requestAnimationFrame(() => tombolTutupRef.current?.focus());

    const saatTekanTombol = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onTutup();
        return;
      }
      if (e.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const dapatDifokus = Array.from(
        dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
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
      asalFokus?.focus?.();
    };
  }, [berita, onTutup]);

  if (!berita) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-tirai/75 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onTutup();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-detail-berita"
        tabIndex={-1}
        className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-line bg-surface p-5 text-fg"
      >
        <button
          ref={tombolTutupRef}
          type="button"
          onClick={onTutup}
          aria-label="Tutup detail berita"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-lg text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
        >
          <Ikon nama="x" className="h-5 w-5" />
        </button>

        <div className="pr-10">
          <p className="text-[11.5px] font-medium uppercase tracking-wide text-gold-kuat">
            {berita.kategori}
          </p>
          <p className="mt-1 text-[12px] text-fg-muted">{berita.tanggal}</p>
          <h2 id="judul-detail-berita" className="mt-2 font-display text-[21px] leading-snug text-fg">
            {berita.judul}
          </h2>
        </div>

        <div className="mt-4 space-y-3 border-t border-line pt-4">
          {berita.isi.map((paragraf, i) => (
            <p key={i} className="text-[13px] leading-relaxed text-fg-muted">
              {paragraf}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
