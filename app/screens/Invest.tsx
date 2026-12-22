'use client';
import React, { memo, useMemo, useState } from 'react';
import Tombol from '../components/ui/Tombol';

/*
  Katalog produk.
  Arah desain sama dengan Beranda: editorial-finansial, navy + emas,
  dial ENERGY 2 / RHYTHM 2 / MOTION 1.
  Fokus layar: angka paket. Angka ditata sebagai daftar definisi supaya
  label dan nilai terbaca berpasangan, juga oleh pembaca layar.
  Tab di atas memisahkan paket harian, mingguan, dan bulanan.
*/

export interface Produk {
  id: string | number;
  title: string;
  desc: string;
  minInvest: number;
  dailyProfit: number;
  duration: number;
  tipeDurasi?: string;
  about?: string;
  howItWorks?: string[];
  // Paket harian hanya bisa dibeli sekali per user.
  sudahDibeli?: boolean;
}

type Status = 'memuat' | 'siap' | 'galat';

const PILIHAN_DURASI = ['harian', 'mingguan', 'bulanan'] as const;
type TipeDurasi = (typeof PILIHAN_DURASI)[number];

const LABEL_DURASI: Record<TipeDurasi, string> = {
  harian: 'Harian',
  mingguan: 'Mingguan',
  bulanan: 'Bulanan',
};

// Nilai tak dikenal dari database jatuh ke 'harian' supaya paket tidak hilang dari katalog.
function tipeProduk(produk: Produk): TipeDurasi {
  const nilai = String(produk.tipeDurasi || '').toLowerCase();
  return (PILIHAN_DURASI as readonly string[]).includes(nilai) ? (nilai as TipeDurasi) : 'harian';
}

interface InvestProps {
  products: Produk[];
  status: Status;
  muatUlang: () => void;
  onDetail: (produk: Produk) => void;
  formatRp: (angka: number) => string;
}

// Total profit dihitung dari data paket, bukan angka tambahan.
function totalProfit(produk: Produk) {
  return produk.duration * produk.dailyProfit;
}

function Kerangka() {
  return (
    <div aria-hidden="true" className="rounded-2xl border border-line bg-surface p-3">
      <div className="h-3 w-14 rounded bg-surface-2" />
      <div className="mt-2.5 h-4 w-full rounded bg-surface-2" />
      <div className="mt-1.5 h-4 w-3/4 rounded bg-surface-2" />
      <div className="mt-3 h-3 w-2/3 rounded bg-surface-2" />
      <div className="mt-2 h-3 w-1/2 rounded bg-surface-2" />
    </div>
  );
}

function Invest({
  products,
  status,
  muatUlang,
  onDetail,
  formatRp,
}: InvestProps) {
  const [durasi, setDurasi] = useState<TipeDurasi>('harian');

  // Kelompokkan dan urutkan sekali saja saat daftar paket berubah.
  const paketPerDurasi = useMemo(() => {
    const kelompok: Record<TipeDurasi, Produk[]> = { harian: [], mingguan: [], bulanan: [] };
    for (const produk of products) {
      kelompok[tipeProduk(produk)].push(produk);
    }
    for (const tipe of PILIHAN_DURASI) {
      kelompok[tipe].sort((a, b) => a.minInvest - b.minInvest);
    }
    return kelompok;
  }, [products]);

  const daftar = paketPerDurasi[durasi];

  return (
    <section className="px-6 pt-1" aria-labelledby="judul-katalog">
      <h1 id="judul-katalog" className="font-display text-[28px] leading-tight text-fg">
        Paket Investasi
      </h1>
        <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">
          Pilih paket sesuai kebutuhan Anda. Lihat detail paket sebelum berinvestasi.
        </p>
      <div
        role="tablist"
        aria-label="Pilih jenis durasi"
        className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-line bg-surface p-1"
      >
        {PILIHAN_DURASI.map((tipe) => {
          const aktif = durasi === tipe;
          const jumlah = paketPerDurasi[tipe].length;

          return (
            <button
              key={tipe}
              type="button"
              role="tab"
              aria-selected={aktif}
              onClick={() => setDurasi(tipe)}
              className={`flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2 text-[13px] transition-colors ${
                aktif
                  ? 'bg-gold font-semibold text-gold-fg'
                  : 'text-fg-muted hover:text-fg'
              }`}
            >
              {LABEL_DURASI[tipe]}
              <span className={`angka text-[11px] ${aktif ? 'text-gold-fg/80' : 'text-fg-muted'}`}>
                {jumlah}
              </span>
            </button>
          );
        })}
      </div>

      {status === 'memuat' && (
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3" role="status">
          <span className="sr-only">Memuat katalog paket</span>
          <Kerangka />
          <Kerangka />
        </div>
      )}

      {status === 'galat' && (
        <div className="mt-4 rounded-2xl border border-danger/35 bg-danger/8 p-5">
          <p className="text-[14px] font-semibold text-fg">Katalog gagal dimuat.</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
            Periksa koneksi Anda, lalu coba lagi.
          </p>
          <Tombol variasi="kedua" className="mt-4" onClick={muatUlang}>
            Coba lagi
          </Tombol>
        </div>
      )}

      {status === 'siap' && products.length === 0 && (
        <div className="mt-4 rounded-2xl border border-dashed border-line bg-surface p-5">
          <p className="text-[14px] font-semibold text-fg">Belum ada paket tersedia.</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
            Paket baru akan muncul di sini setelah ditambahkan.
          </p>
          <Tombol variasi="kedua" className="mt-4" onClick={muatUlang}>
            Muat ulang
          </Tombol>
        </div>
      )}

      {status === 'siap' && products.length > 0 && daftar.length === 0 && (
        <div className="mt-4 rounded-2xl border border-dashed border-line bg-surface p-5">
          <p className="text-[14px] font-semibold text-fg">
            Belum ada paket durasi {LABEL_DURASI[durasi].toLowerCase()}.
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
            Pilih tab lain, atau muat ulang katalog.
          </p>
          <Tombol variasi="kedua" className="mt-4" onClick={muatUlang}>
            Muat ulang
          </Tombol>
        </div>
      )}

      {status === 'siap' && daftar.length > 0 && (
        <div
          className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3"
          role="tabpanel"
          aria-label={`Paket ${LABEL_DURASI[durasi]}`}
        >
          {daftar.map((produk) => {
            const sudah = Boolean(produk.sudahDibeli);

            return (
              <button
                key={produk.id}
                type="button"
                disabled={sudah}
                onClick={() => onDetail(produk)}
                aria-disabled={sudah}
                className={`flex h-full w-full flex-col rounded-2xl border border-line bg-surface p-3 text-left transition-colors ${
                  sudah
                    ? 'cursor-not-allowed'
                    : 'hover:border-gold/40 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'
                }`}
              >
              <span className="flex flex-wrap items-center gap-1">
                <span className="rounded-md bg-surface-2 px-1.5 py-0.5 text-[10.5px] font-medium text-fg-muted">
                  {produk.duration} hari
                </span>
                {sudah && (
                  <span className="rounded-md border border-gold/45 bg-gold/10 px-1.5 py-0.5 text-[10.5px] font-semibold text-gold-kuat">
                    Sudah dibeli
                  </span>
                )}
              </span>

              <h2 className="mt-2 line-clamp-2 min-h-[2.6em] text-[13.5px] font-semibold leading-snug text-fg">
                {produk.title}
              </h2>

              <dl className="mt-3 flex flex-col gap-2 border-t border-line pt-2.5">
                <div>
                  <dt className="text-[10.5px] text-fg-muted">Profit / hari</dt>
                  <dd className="angka mt-0.5 text-[13px] font-semibold text-gold-kuat">
                    {formatRp(produk.dailyProfit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] text-fg-muted">Modal</dt>
                  <dd className="angka mt-0.5 text-[12.5px] font-semibold text-fg">
                    {formatRp(produk.minInvest)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10.5px] text-fg-muted">Total profit {produk.duration} hari</dt>
                  <dd className="angka mt-0.5 text-[12.5px] font-semibold text-fg">
                    {formatRp(totalProfit(produk))}
                  </dd>
                </div>
              </dl>

              <span
                className={`mt-auto pt-3 text-[12px] font-medium ${
                  sudah ? 'text-fg-muted' : 'text-gold-kuat'
                }`}
              >
                {sudah ? 'Tidak bisa dibeli lagi' : 'Lihat detail'}
              </span>
            </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default memo(Invest);
