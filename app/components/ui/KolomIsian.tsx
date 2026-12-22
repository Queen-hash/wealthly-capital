'use client';
import React, { useId } from 'react';
import Ikon from './Ikon';

// Kolom isian: label di atas, garis tipis, galat menempel di bawah kolom.
interface KolomIsianProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  galat?: string;
  petunjuk?: string;
  aksi?: React.ReactNode;
}

export function KolomIsian({
  label,
  galat,
  petunjuk,
  aksi,
  id,
  className = '',
  'aria-describedby': describedBy,
  ...sisa
}: KolomIsianProps) {
  const idOtomatis = useId();
  const kolomId = id || idOtomatis;
  const galatId = `${kolomId}-galat`;
  // Kolom menunjuk pesan galatnya sendiri, lalu pesan lain dari pemanggil.
  const terhubung = [describedBy, galat ? galatId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={kolomId} className="text-[12.5px] font-medium tracking-wide text-fg-muted">
          {label}
        </label>
        {petunjuk && <span className="text-[11px] text-fg-muted">{petunjuk}</span>}
      </div>

      <div
        className={[
          'bidang-isian flex items-center gap-2 rounded-xl border bg-surface px-3.5',
          'transition-[border-color,box-shadow] duration-200',
          galat ? 'bidang-galat border-danger/70' : 'border-line-strong',
        ].join(' ')}
      >
        <input
          id={kolomId}
          aria-invalid={galat ? true : undefined}
          aria-describedby={terhubung}
          className={`h-12 w-full bg-transparent text-[15px] text-fg placeholder:text-fg-muted/80 outline-none ${className}`}
          {...sisa}
        />
        {aksi}
      </div>

      {galat && (
        <p id={galatId} className="mt-1.5 text-[12px] text-danger">
          {galat}
        </p>
      )}
    </div>
  );
}

interface PilihOpsiProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  galat?: string;
}

export function PilihOpsi({
  label,
  galat,
  id,
  className = '',
  children,
  'aria-describedby': describedBy,
  ...sisa
}: PilihOpsiProps) {
  const idOtomatis = useId();
  const kolomId = id || idOtomatis;
  const galatId = `${kolomId}-galat`;
  const terhubung = [describedBy, galat ? galatId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div>
      <label htmlFor={kolomId} className="mb-1.5 block text-[12.5px] font-medium tracking-wide text-fg-muted">
        {label}
      </label>

      <div
        className={[
          'bidang-isian relative flex items-center rounded-xl border bg-surface',
          'transition-[border-color,box-shadow] duration-200',
          galat ? 'bidang-galat border-danger/70' : 'border-line-strong',
        ].join(' ')}
      >
        <select
          id={kolomId}
          aria-invalid={galat ? true : undefined}
          aria-describedby={terhubung}
          className={`h-12 w-full appearance-none bg-transparent px-3.5 pr-10 text-[15px] text-fg outline-none ${className}`}
          {...sisa}
        >
          {children}
        </select>
        <Ikon
          nama="caret-down"
          className="pointer-events-none absolute right-3.5 h-4 w-4 text-fg-muted"
        />
      </div>

      {galat && (
        <p id={galatId} className="mt-1.5 text-[12px] text-danger">
          {galat}
        </p>
      )}
    </div>
  );
}
