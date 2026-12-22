'use client';
import React, { memo, useMemo, useState } from 'react';
import { Clock } from 'lucide-react';
import Tombol from '../components/ui/Tombol';
import { teksPencairan, formatTanggal } from '../lib/formatTanggal';

/*
  Portofolio.
  Arah desain sama dengan Beranda dan Invest: navy + emas, datar, bergaris tipis.
  Fokus layar: saldo bebas dan progres tiap kontrak.
  Semua angka dari API: nominal, profit_harian, total_profit_kontrak, hari_berjalan,
  durasi_hari, sisa_hari, tanggal_selesai.
*/

interface Kontrak {
  id?: string | number;
  nama_produk: string;
  nominal: number | string;
  profit_harian: number | string;
  durasi_hari: number;
  hari_berjalan: number;
  sisa_hari?: number;
  total_profit_kontrak?: number | string;
  tipe_durasi?: string;
  tanggal_selesai?: string;
  siap_cair?: boolean;
}

type Status = 'memuat' | 'siap' | 'galat';

const LABEL_DURASI: Record<string, string> = {
  harian: 'Harian',
  mingguan: 'Mingguan',
  bulanan: 'Bulanan',
};

const BATAS_KONTRAK = 10;

function angka(nilai: number | string | undefined) {
  const n = Number(nilai);
  return Number.isFinite(n) ? n : 0;
}

function KerangkaKontrak() {
  return (
    <div aria-hidden="true" className="rounded-2xl border border-line bg-surface p-4">
      <div className="h-4 w-2/3 rounded bg-surface-2" />
      <div className="mt-4 h-3 w-1/2 rounded bg-surface-2" />
      <div className="mt-2 h-3 w-2/5 rounded bg-surface-2" />
      <div className="mt-4 h-1.5 w-full rounded-full bg-surface-2" />
    </div>
  );
}

interface PortofolioProps {
  activeInvestments: Kontrak[];
  status: Status;
  saldo: number;
  totalProfitInvest: number;
  formatRp: (angka: number) => string;
  muatUlang: () => void;
  setActiveTab: (tab: string) => void;
}

function Portofolio({
  activeInvestments,
  status,
  saldo,
  totalProfitInvest,
  formatRp,
  muatUlang,
  setActiveTab,
}: PortofolioProps) {
  const [tampilSemua, setTampilSemua] = useState(false);

  const { kontrakTampil, modalTerkunci, totalKembali } = useMemo(() => {
    const tampil = tampilSemua ? activeInvestments : activeInvestments.slice(0, BATAS_KONTRAK);
    const modal = activeInvestments.reduce((total, item) => total + angka(item.nominal), 0);
    const kembali = activeInvestments.reduce((total, item) => {
      const profit = item.total_profit_kontrak ?? angka(item.profit_harian) * item.durasi_hari;
      return total + angka(item.nominal) + angka(profit);
    }, 0);
    return { kontrakTampil: tampil, modalTerkunci: modal, totalKembali: kembali };
  }, [activeInvestments, tampilSemua]);

  return (
    <div className="pb-2">
      <section className="px-6" aria-labelledby="judul-portofolio">
        <div className="flex items-center justify-between gap-3">
          <h1 id="judul-portofolio" className="font-display text-[28px] leading-tight text-fg">
            Portofolio
          </h1>
          <button
            type="button"
            onClick={() => setActiveTab('history_trx')}
            className="-mr-1 flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-[12.5px] font-medium text-gold-kuat hover:underline"
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Riwayat
          </button>
        </div>

        <div className="latar-dalam mt-4 rounded-3xl border border-line bg-surface px-5 pb-4 pt-4">
          <h2 className="text-[12.5px] font-medium text-fg-muted">Saldo bebas, bisa ditarik</h2>
          <p className="angka mt-1.5 font-display text-[36px] leading-none tracking-tight text-fg">
            {formatRp(saldo)}
          </p>

          {totalProfitInvest > 0 && (
            <p className="mt-3 border-t border-line pt-3 text-[12.5px] text-fg-muted">
              <span className="angka font-semibold text-gold-kuat">+ {formatRp(totalProfitInvest)}</span>{' '}
              profit sudah cair
            </p>
          )}

          <dl className="mt-4 grid grid-cols-2 gap-x-4 border-t border-line pt-3.5">
            <div>
              <dt className="text-[11.5px] text-fg-muted">Modal terkunci</dt>
              <dd className="angka mt-0.5 text-[15px] font-semibold text-fg">
                {formatRp(modalTerkunci)}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] text-fg-muted">Total yang bisa dicairkan</dt>
              <dd className="angka mt-0.5 text-[15px] font-semibold text-fg">
                {formatRp(totalKembali)}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mt-7 px-6" aria-labelledby="judul-kontrak">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="judul-kontrak" className="text-[15px] font-semibold text-fg">
            Kontrak berjalan
          </h2>
          {status === 'siap' && activeInvestments.length > 0 && (
            <span className="angka text-[12.5px] text-fg-muted">
              {activeInvestments.length} kontrak
            </span>
          )}
        </div>

        {status === 'memuat' && (
          <div className="mt-3 flex flex-col gap-2.5" role="status">
            <span className="sr-only">Memuat data kontrak</span>
            <KerangkaKontrak />
            <KerangkaKontrak />
          </div>
        )}

        {status === 'galat' && (
          <div className="mt-3 rounded-2xl border border-danger/35 bg-danger/8 p-5">
            <p className="text-[14px] font-semibold text-fg">Data kontrak gagal dimuat.</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
              Periksa koneksi Anda, lalu coba lagi.
            </p>
            <Tombol variasi="kedua" className="mt-4" onClick={muatUlang}>
              Coba lagi
            </Tombol>
          </div>
        )}

        {status === 'siap' && activeInvestments.length === 0 && (
          <div className="mt-3 rounded-2xl border border-dashed border-line bg-surface p-5">
            <p className="text-[14px] font-semibold text-fg">Belum ada kontrak berjalan.</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
              Kontrak yang Anda beli akan muncul di sini beserta sisa waktunya.
            </p>
            <Tombol variasi="kedua" className="mt-4" onClick={() => setActiveTab('invest')}>
              Lihat paket
            </Tombol>
          </div>
        )}

        {status === 'siap' && activeInvestments.length > 0 && (
          <div className="mt-3 flex flex-col gap-2.5">
            {kontrakTampil.map((inv, idx) => {
              const durasi = inv.durasi_hari > 0 ? inv.durasi_hari : 1;
              const berjalan = Math.min(durasi, Math.max(0, inv.hari_berjalan || 0));
              const sisa = inv.sisa_hari ?? Math.max(0, durasi - berjalan);
              const progres = Math.min(100, Math.max(0, (berjalan / durasi) * 100));
              const nominal = angka(inv.nominal);
              const profitKontrak = angka(inv.total_profit_kontrak ?? angka(inv.profit_harian) * durasi);
              const labelDurasi = LABEL_DURASI[(inv.tipe_durasi || 'harian').toLowerCase()] || 'Harian';
              const selesai = formatTanggal(inv.tanggal_selesai);

              return (
                <article
                  key={inv.id ?? idx}
                  className="rounded-2xl border border-line bg-surface p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="min-w-0 text-[14px] font-semibold leading-snug text-fg">
                      {inv.nama_produk}
                    </h3>
                    <span className="shrink-0 text-[11.5px] text-fg-muted">
                      {labelDurasi} · {durasi} hari
                    </span>
                  </div>

                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                    <div>
                      <dt className="text-[11.5px] text-fg-muted">Modal</dt>
                      <dd className="angka mt-0.5 text-[14.5px] font-semibold text-fg">
                        {formatRp(nominal)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11.5px] text-fg-muted">Profit per hari</dt>
                      <dd className="angka mt-0.5 text-[14.5px] font-semibold text-gold-kuat">
                        {formatRp(angka(inv.profit_harian))}
                      </dd>
                    </div>
                    <div className="col-span-2 border-t border-line pt-3">
                      <dt className="text-[11.5px] text-fg-muted">Total yang bisa dicairkan</dt>
                      <dd className="angka mt-0.5 text-[14.5px] font-semibold text-fg">
                        {formatRp(nominal + profitKontrak)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4">
                    <div className="flex items-baseline justify-between gap-3 text-[11.5px] text-fg-muted">
                      <span className="angka">
                        Hari {berjalan} dari {durasi}
                      </span>
                      <span className="angka">
                        {selesai ? `Selesai ${selesai}` : `Sisa ${sisa} hari`}
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={Math.round(progres)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Progres ${inv.nama_produk || 'kontrak'}`}
                      className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2"
                    >
                      <div className="h-full rounded-full bg-gold" style={{ width: `${progres}%` }} />
                    </div>
                  </div>

                  <p
                    className={`mt-3 text-[12px] ${
                      inv.siap_cair ? 'font-medium text-gold-kuat' : 'text-fg-muted'
                    }`}
                  >
                    {teksPencairan(inv)}
                  </p>
                </article>
              );
            })}
            {activeInvestments.length > BATAS_KONTRAK && (
              <button
                type="button"
                onClick={() => setTampilSemua((v) => !v)}
                className="flex min-h-11 w-full items-center justify-center rounded-lg px-3 text-[12.5px] font-medium text-gold-kuat transition-colors hover:bg-surface-2"
              >
                {tampilSemua
                  ? 'Tampilkan lebih sedikit'
                  : `Tampilkan semua kontrak (${activeInvestments.length})`}
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default memo(Portofolio);
