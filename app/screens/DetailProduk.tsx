'use client';
import React, { memo } from 'react';
import { ChevronLeft } from 'lucide-react';
import Tombol from '../components/ui/Tombol';
import type { Produk } from './Invest';

/*
  Detail paket.
  Urutan baca: hasil akhir, angka paket, jadwal pencairan, lalu penjelasan.
  Semua angka dihitung dari data paket. Tidak ada angka tambahan.
  Tombol aksi menempel di atas navigasi dan mengikuti isi saldo.
*/

interface DetailProdukProps {
  produk: Produk;
  saldo: number;
  formatRp: (angka: number) => string;
  onKembali: () => void;
  onBeli: () => void;
  onTambahSaldo: () => void;
}

function DetailProduk({
  produk,
  saldo,
  formatRp,
  onKembali,
  onBeli,
  onTambahSaldo,
}: DetailProdukProps) {
  const totalProfit = produk.duration * produk.dailyProfit;
  const totalKembali = produk.minInvest + totalProfit;
  const imbalHasil = produk.minInvest > 0 ? (totalProfit / produk.minInvest) * 100 : 0;
  const cukup = saldo >= produk.minInvest;
  const langkah = produk.howItWorks ?? [];
  const harian = (produk.tipeDurasi || 'harian') === 'harian';

  const judulHasil = harian
    ? 'Total yang Anda terima besok'
    : `Total yang Anda terima setelah ${produk.duration} hari`;

  const jadwal = harian
    ? [
        { waktu: 'Hari ini', isi: `Modal ${formatRp(produk.minInvest)} masuk kontrak ${produk.duration} hari.` },
        {
          waktu: 'Besok',
          isi: `Modal dan profit ${formatRp(totalProfit)} masuk saldo. Setelah itu bisa ditarik.`,
        },
      ]
    : [
        { waktu: 'Hari ini', isi: `Modal ${formatRp(produk.minInvest)} masuk kontrak ${produk.duration} hari.` },
        {
          waktu: 'Tiap hari',
          isi: `Profit ${formatRp(produk.dailyProfit)} tercatat berjalan, belum masuk saldo.`,
        },
        {
          waktu: `Hari ke-${produk.duration}`,
          isi: `Modal dan total profit ${formatRp(totalProfit)} masuk saldo. Sebelum itu dana terkunci.`,
        },
      ];

  return (
    <div className="relative">
      <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-ink px-6 py-2.5">
        <button
          type="button"
          onClick={onKembali}
          aria-label="Kembali ke katalog"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line text-fg-muted transition-colors hover:border-gold/45 hover:text-fg"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <h2 className="truncate text-[14px] font-semibold text-fg">Detail Investasi</h2>
      </div>

      <div className="px-6 pt-6">
        <p className="text-[12px] text-fg-muted">
          {harian ? 'Paket harian' : `Paket ${produk.tipeDurasi || 'mingguan'}`} · kontrak {produk.duration} hari
        </p>
        <h1 className="mt-1 font-display text-[28px] leading-tight text-fg">{produk.title}</h1>
        <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{produk.desc}</p>

        <section
          aria-labelledby="judul-hasil"
          className="mt-5 rounded-2xl border border-gold/30 bg-surface p-4"
        >
          <h2 id="judul-hasil" className="text-[12px] text-fg-muted">
            {judulHasil}
          </h2>
          <p className="angka mt-1 text-[28px] font-semibold leading-none text-gold-kuat">
            {formatRp(totalKembali)}
          </p>
          <p className="mt-2 text-[12px] text-fg-muted">
            Modal {formatRp(produk.minInvest)} + profit {formatRp(totalProfit)}
          </p>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-3.5">
            <div>
              <dt className="text-[11.5px] text-fg-muted">Profit per hari</dt>
              <dd className="angka mt-0.5 text-[15px] font-semibold text-fg">
                {formatRp(produk.dailyProfit)}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-fg-muted">Imbal hasil total</dt>
              <dd className="angka mt-0.5 text-[15px] font-semibold text-fg">
                {imbalHasil.toFixed(1).replace('.', ',')}%
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="judul-jadwal" className="mt-6">
          <h2 id="judul-jadwal" className="text-[14px] font-semibold text-fg">
            Jadwal pencairan
          </h2>
          <ol className="mt-3 flex flex-col rounded-2xl border border-line bg-surface px-4">
            {jadwal.map((baris, idx) => (
              <li
                key={baris.waktu}
                className={`py-3.5 ${idx > 0 ? 'border-t border-line' : ''}`}
              >
                <p className="text-[12px] font-semibold text-gold-kuat">{baris.waktu}</p>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-fg-muted">{baris.isi}</p>
              </li>
            ))}
          </ol>
        </section>

        {produk.about && (
          <section className="mt-6" aria-labelledby="judul-tentang">
            <h2 id="judul-tentang" className="text-[14px] font-semibold text-fg">
              Tentang produk
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{produk.about}</p>
          </section>
        )}

        {langkah.length > 0 && (
          <section className="mt-6" aria-labelledby="judul-cara-kerja">
            <h2 id="judul-cara-kerja" className="text-[14px] font-semibold text-fg">
              Cara kerja
            </h2>
            <ol className="mt-3 flex flex-col gap-3">
              {langkah.map((isi, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="angka mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/45 text-[11.5px] font-semibold text-gold-kuat">
                    {idx + 1}
                  </span>
                  <p className="text-[13px] leading-relaxed text-fg-muted">{isi}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {/* Ruang kosong di bawah supaya teks terakhir tidak tertutup bilah tombol. */}
      <div aria-hidden="true" className="h-40" />

      <div className="sticky bottom-16 z-20 border-t border-line bg-ink px-6 py-3">
        {cukup ? (
          <>
            <p className="mb-2 text-[12px] text-fg-muted">
              Saldo Anda {formatRp(saldo)}. Modal {formatRp(produk.minInvest)} dipotong saat mulai.
            </p>
            <Tombol penuh onClick={onBeli}>
              Mulai Investasi
            </Tombol>
          </>
        ) : (
          <>
            <p className="text-[12px] text-fg-muted">
              Saldo belum cukup. Modal {formatRp(produk.minInvest)}, saldo Anda {formatRp(saldo)}.
            </p>
            <Tombol penuh className="mt-2.5" onClick={onTambahSaldo}>
              Tambah saldo
            </Tombol>
          </>
        )}
      </div>
    </div>
  );
}

export default memo(DetailProduk);
