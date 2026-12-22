'use client';
import React, { memo, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpFromLine,
  Clock,
  Cpu,
  Users,
} from 'lucide-react';
import Tombol from '../components/ui/Tombol';
import BeritaModal from '../components/modals/BeritaModal';
import { DAFTAR_BERITA, type Berita } from '../lib/berita';
import { teksPencairan } from '../lib/formatTanggal';

/*
  Beranda.
  Arah desain: editorial-finansial, navy + emas, dial ENERGY 2 / RHYTHM 2 / MOTION 1.
  Satu fokus per layar: kartu saldo. Sisanya menurun kepentingannya.
  Gerak hanya di hover dan tekan, tidak ada animasi berulang.
*/

interface PaketAktif {
  nama_produk?: string;
  hari_berjalan: number;
  durasi_hari: number;
  profit_harian: number;
  tipe_durasi?: string;
  tanggal_selesai?: string;
  siap_cair?: boolean;
}

interface DataPengguna {
  saldo?: number;
}

interface BerandaProps {
  userData: DataPengguna | null;
  activeInvestments: PaketAktif[];
  totalProfitInvest: number;
  formatRp: (angka: number) => string;
  setActiveTab: (tab: string) => void;
}

function Kerangka({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`rounded-lg bg-surface-2 ${className}`} />;
}

function Beranda({
  userData,
  activeInvestments,
  totalProfitInvest,
  formatRp,
  setActiveTab,
}: BerandaProps) {
  const memuat = !userData;
  const BATAS_KONTRAK = 3;
  const kontrakTampil = activeInvestments.slice(0, BATAS_KONTRAK);
  const [beritaTerbuka, setBeritaTerbuka] = useState<Berita | null>(null);
  const [tampilSemuaBerita, setTampilSemuaBerita] = useState(false);
  const beritaTampil = tampilSemuaBerita ? DAFTAR_BERITA : DAFTAR_BERITA.slice(0, 3);

  return (
    <div className="pb-2">
      <section className="px-6" aria-labelledby="judul-saldo">
        <div className="latar-dalam rounded-3xl border border-line bg-surface px-5 pb-4 pt-4">
          <h1 id="judul-saldo" className="text-[12.5px] font-medium text-fg-muted">
            Total Portofolio (Aktif)
          </h1>

          {memuat ? (
            <div role="status" className="mt-2.5">
              <span className="sr-only">Memuat saldo</span>
              <Kerangka className="h-9 w-44" />
            </div>
          ) : (
            <p className="angka mt-1.5 font-display text-[36px] leading-none tracking-tight text-fg">
              {formatRp(userData?.saldo || 0)}
            </p>
          )}

          {totalProfitInvest > 0 && (
            <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t border-line pt-3">
              <span className="angka text-[13.5px] font-semibold text-gold-kuat">
                + {formatRp(totalProfitInvest)}
              </span>
              <span className="text-[12.5px] text-fg-muted">Profit sudah cair</span>
            </div>
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <Tombol onClick={() => setActiveTab('deposit')} penuh>
            <ArrowDownToLine className="h-[18px] w-[18px]" aria-hidden="true" />
            Deposit
          </Tombol>
          <Tombol variasi="kedua" onClick={() => setActiveTab('withdraw')} penuh>
            <ArrowUpFromLine className="h-[18px] w-[18px]" aria-hidden="true" />
            Tarik
          </Tombol>
        </div>
      </section>

      <section className="mt-6 px-6" aria-label="Ringkasan akun">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-line bg-surface p-4">
            <Cpu className="h-4 w-4 text-fg-muted" aria-hidden="true" />
            <p className="mt-3 text-[12px] text-fg-muted">Bot AI Aktif</p>
            <p className="angka mt-0.5 text-[15px] font-semibold text-fg">
              {activeInvestments.length} Kontrak
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-4">
            <Users className="h-4 w-4 text-fg-muted" aria-hidden="true" />
            <p className="mt-3 text-[12px] text-fg-muted">Bonus Referral</p>
            <p className="angka mt-0.5 text-[15px] font-semibold text-fg">{formatRp(0)}</p>
          </div>
        </div>
      </section>

      <section className="mt-7 px-6" aria-labelledby="judul-berjalan">
        <div className="flex items-center justify-between">
          <h2 id="judul-berjalan" className="text-[15px] font-semibold text-fg">
            Berjalan Saat Ini
          </h2>
          <button
            type="button"
            onClick={() => setActiveTab('invest')}
            className="-mr-1 flex min-h-11 items-center gap-1 rounded-lg px-1 text-[12.5px] font-medium text-gold-kuat hover:underline"
          >
            Detail
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {memuat ? (
          <div className="mt-2 flex flex-col gap-2.5" aria-hidden="true">
            <Kerangka className="h-[86px] rounded-2xl" />
          </div>
        ) : activeInvestments.length === 0 ? (
          <div className="mt-2 rounded-2xl border border-dashed border-line bg-surface p-5">
            <p className="text-[14px] font-semibold text-fg">Belum ada paket aktif</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
              Paket yang Anda beli akan muncul di sini beserta progres hariannya.
            </p>
            <Tombol variasi="kedua" className="mt-4" onClick={() => setActiveTab('invest')}>
              Lihat paket
            </Tombol>
          </div>
        ) : (
          <div className="mt-2 flex flex-col gap-2.5">
            {kontrakTampil.map((inv, idx) => {
              const progres = inv.durasi_hari > 0 ? (inv.hari_berjalan / inv.durasi_hari) * 100 : 0;
              const progresAman = Math.min(100, Math.max(0, progres));

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveTab('portfolio')}
                  className="w-full rounded-2xl border border-line bg-surface p-4 text-left transition-colors hover:border-gold/40 hover:bg-surface-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-fg">{inv.nama_produk}</p>
                      <p className="mt-1 text-[12.5px] text-fg-muted">
                        Profit dihitung saat kontrak selesai
                      </p>
                      <p className="mt-1 text-[11.5px] text-fg-muted">{teksPencairan(inv)}</p>
                    </div>
                    <p className="flex shrink-0 items-center gap-1 text-[12px] text-fg-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {inv.hari_berjalan}/{inv.durasi_hari} hari
                    </p>
                  </div>

                  <div
                    role="progressbar"
                    aria-valuenow={Math.round(progresAman)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Progres ${inv.nama_produk ?? 'paket'}`}
                    className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line"
                  >
                    <div
                      className="h-full rounded-full bg-gold-kuat"
                      style={{ width: `${progresAman}%` }}
                    />
                  </div>
                </button>
              );
            })}
            {activeInvestments.length > BATAS_KONTRAK && (
              <button
                type="button"
                onClick={() => setActiveTab('portfolio')}
                className="flex min-h-11 w-full items-center justify-center rounded-lg px-3 text-[12.5px] font-medium text-gold-kuat transition-colors hover:bg-surface-2"
              >
                Lihat semua kontrak ({activeInvestments.length})
              </button>
            )}
          </div>
        )}
      </section>

      <section className="mt-7 px-6 pb-4" aria-labelledby="judul-berita-ai">
        <h2 id="judul-berita-ai" className="text-[15px] font-semibold text-fg">
          Berita AI Terbaru
        </h2>
        <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
          Perkembangan AI dan penerapannya di pasar modal.
        </p>

        <div className="mt-3 flex flex-col gap-2.5">
          {beritaTampil.map((berita) => (
            <button
              key={berita.id}
              type="button"
              onClick={() => setBeritaTerbuka(berita)}
              className="w-full rounded-2xl border border-line bg-surface p-4 text-left transition-colors hover:border-gold/40 hover:bg-surface-2"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11.5px] font-medium text-gold-kuat">{berita.kategori}</span>
                <span className="shrink-0 text-[11.5px] text-fg-muted">{berita.tanggal}</span>
              </div>
              <p className="mt-2 text-[14px] font-semibold leading-snug text-fg">{berita.judul}</p>
              <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-fg-muted">
                {berita.ringkasan}
              </p>
              <span className="mt-2 inline-block text-[12.5px] font-medium text-gold-kuat">
                Baca penjelasan
              </span>
            </button>
          ))}
        </div>

        {DAFTAR_BERITA.length > 3 && (
          <button
            type="button"
            onClick={() => setTampilSemuaBerita((v) => !v)}
            className="mt-1 flex min-h-11 w-full items-center justify-center rounded-lg px-3 text-[12.5px] font-medium text-gold-kuat transition-colors hover:bg-surface-2"
          >
            {tampilSemuaBerita ? 'Tampilkan lebih sedikit' : `Lihat semua berita (${DAFTAR_BERITA.length})`}
          </button>
        )}
      </section>

      <BeritaModal berita={beritaTerbuka} onTutup={() => setBeritaTerbuka(null)} />
    </div>
  );
}

export default memo(Beranda);
