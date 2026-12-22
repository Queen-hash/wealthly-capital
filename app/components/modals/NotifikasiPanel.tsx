'use client';
import React, { useEffect, useRef } from 'react';
import Ikon, { type NamaIkon } from '../ui/Ikon';
import Tombol from '../ui/Tombol';
import { waktuRelatif } from '../../lib/formatTanggal';

export interface NotifikasiItem {
  id?: number | string;
  judul?: string;
  pesan?: string;
  is_read?: number | string;
  created_at?: string;
}

interface NotifikasiPanelProps {
  buka: boolean;
  status: 'memuat' | 'siap' | 'galat';
  daftar: NotifikasiItem[];
  isDarkMode: boolean;
  onTutup: () => void;
  onMuatUlang: () => void;
  onTandaiSemua: () => void;
}

interface GayaKategori {
  ikon: NamaIkon;
  kelas: string;
}

function kategoriNotif(judul: string, isDarkMode: boolean): GayaKategori {
  const teks = judul.toLowerCase();
  if (teks.includes('deposit') || teks.includes('setor')) {
    return {
      ikon: 'arrow-down',
      kelas: `${isDarkMode ? 'text-emerald-400' : 'text-emerald-700'} bg-emerald-500/10`,
    };
  }
  if (teks.includes('tarik') || teks.includes('penarikan') || teks.includes('withdraw')) {
    return { ikon: 'arrow-up', kelas: 'text-danger bg-danger/10' };
  }
  if (teks.includes('investasi') || teks.includes('paket') || teks.includes('profit')) {
    return { ikon: 'chart-line-up', kelas: 'text-gold-kuat bg-gold-kuat/10' };
  }
  return { ikon: 'bell-simple', kelas: 'text-fg-muted bg-surface-2' };
}

export default function NotifikasiPanel({
  buka,
  status,
  daftar,
  isDarkMode,
  onTutup,
  onMuatUlang,
  onTandaiSemua,
}: NotifikasiPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Escape menutup panel, Tab berputar di dalam panel, fokus kembali setelah ditutup.
  useEffect(() => {
    if (!buka) return;

    const sebelumnya = document.activeElement as HTMLElement | null;
    const gambar = requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const pertama = panel.querySelector<HTMLElement>('button:not(:disabled), [tabindex]:not([tabindex="-1"])');
      const tombolTutup = panel.querySelector<HTMLElement>('button[data-tutup="notifikasi"]');
      (tombolTutup || pertama || panel).focus();
    });

    const overflowSemula = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const saatTekanTombol = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onTutup();
        return;
      }
      if (e.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const dapatDifokus = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'
        )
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
      document.body.style.overflow = overflowSemula;
      sebelumnya?.focus?.();
    };
  }, [buka, onTutup]);

  if (!buka) return null;

  const belumDibaca = daftar.filter((n) => Number(n.is_read ?? 0) === 0).length;
  const keterangan =
    status === 'memuat'
      ? 'Memuat notifikasi'
      : status === 'galat'
        ? 'Gagal memuat notifikasi'
        : daftar.length === 0
        ? 'Tidak ada pemberitahuan baru'
        : belumDibaca > 0
          ? `${belumDibaca} belum dibaca`
          : 'Semua sudah dibaca';

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-tirai/75"
        aria-hidden="true"
        onClick={onTutup}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-notifikasi"
        aria-describedby="keterangan-notifikasi"
        tabIndex={-1}
        className="relative flex max-h-[80vh] w-full max-w-md flex-col rounded-t-3xl border border-line bg-surface text-fg shadow-2xl sm:rounded-3xl"
      >
        <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-line-strong/60" aria-hidden="true" />

        <div className="flex items-start justify-between gap-3 px-5 pb-3 pt-2">
          <div className="min-w-0">
            <h2 id="judul-notifikasi" className="font-display text-[22px] leading-tight text-fg">
              Notifikasi
            </h2>
            <p id="keterangan-notifikasi" className="mt-1 text-[12.5px] text-fg-muted">
              {keterangan}
            </p>
          </div>
          <button
            type="button"
            data-tutup="notifikasi"
            onClick={onTutup}
            aria-label="Tutup notifikasi"
            className="-mr-5 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <Ikon nama="x" className="h-5 w-5" />
          </button>
        </div>

        {status === 'siap' && belumDibaca > 0 && (
          <div className="px-5 pb-3">
            <button
              type="button"
              onClick={onTandaiSemua}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg text-[12.5px] font-semibold text-gold-kuat hover:underline"
            >
              <Ikon nama="check" className="h-4 w-4" />
              Tandai semua dibaca
            </button>
          </div>
        )}

        <div className="overflow-y-auto overscroll-contain border-t border-line">
          {status === 'memuat' ? (
            <div role="status" className="flex flex-col gap-3 p-5">
              <span className="sr-only">Memuat notifikasi</span>
              <div aria-hidden="true" className="flex gap-3">
                <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-surface-2" />
                <div className="flex-1">
                  <div className="h-3.5 w-1/2 animate-pulse rounded-lg bg-surface-2" />
                  <div className="mt-2 h-3 w-full animate-pulse rounded-lg bg-surface-2" />
                </div>
              </div>
              <div aria-hidden="true" className="flex gap-3">
                <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-surface-2" />
                <div className="flex-1">
                  <div className="h-3.5 w-2/5 animate-pulse rounded-lg bg-surface-2" />
                  <div className="mt-2 h-3 w-4/5 animate-pulse rounded-lg bg-surface-2" />
                </div>
              </div>
            </div>
          ) : status === 'galat' ? (
            <div className="flex flex-col items-center px-5 py-10 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-danger/35 bg-danger/10 text-danger">
                <Ikon nama="info" className="h-6 w-6" />
              </span>
              <p className="mt-3 text-[14px] font-semibold text-fg">Notifikasi gagal dimuat</p>
              <p className="mt-1 max-w-[32ch] text-[12.5px] leading-relaxed text-fg-muted">
                Periksa koneksi Anda, lalu coba lagi.
              </p>
              <Tombol variasi="kedua" onClick={onMuatUlang} className="mt-4 h-11">
                Coba lagi
              </Tombol>
            </div>
          ) : daftar.length === 0 ? (
            <div className="flex flex-col items-center px-5 py-10 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-surface-2 text-fg-muted">
                <Ikon nama="bell-simple" className="h-6 w-6" />
              </span>
              <p className="mt-3 text-[14px] font-semibold text-fg">Belum ada notifikasi</p>
              <p className="mt-1 max-w-[32ch] text-[12.5px] leading-relaxed text-fg-muted">
                Kabar tentang deposit, penarikan, dan investasi akan muncul di sini.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {daftar.map((notif, i) => {
                const belum = Number(notif.is_read ?? 0) === 0;
                const gaya = kategoriNotif(notif.judul || '', isDarkMode);
                const waktu = waktuRelatif(notif.created_at);

                return (
                  <li
                    key={notif.id ?? i}
                    className={`flex gap-3 px-5 py-3.5 ${belum ? 'bg-surface-2/60' : ''}`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${gaya.kelas}`}
                    >
                      <Ikon nama={gaya.ikon} className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-[14px] font-semibold leading-snug text-fg">
                        {belum && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-kuat" aria-hidden="true" />
                        )}
                        <span className="min-w-0">
                          {belum && <span className="sr-only">Belum dibaca. </span>}
                          {notif.judul || 'Pemberitahuan'}
                        </span>
                      </p>
                      {notif.pesan && (
                        <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">{notif.pesan}</p>
                      )}
                      {waktu && <p className="mt-1 text-[11.5px] text-fg-muted">{waktu}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
