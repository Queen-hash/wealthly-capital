import React, { memo } from 'react';
import Ikon, { type NamaIkon } from '../components/ui/Ikon';
import { DAFTAR_LEVEL, hitungKeanggotaan, type DataLevel, type ProgresSyarat } from '../lib/keanggotaan';

interface LevelKeanggotaanProps {
  totalInvestasi: unknown;
  jumlahReferral: unknown;
  formatRp: (angka: number) => string;
  onKembali: () => void;
}

function BarisProgres({
  judul,
  progres,
  teksNilai,
}: {
  judul: string;
  progres: ProgresSyarat;
  teksNilai: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[12.5px] font-medium text-fg">{judul}</span>
        <span className="angka text-[12px] text-fg-muted">{teksNilai}</span>
      </div>
      <div
        role="progressbar"
        aria-label={judul}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progres.persen}
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-2"
      >
        <div
          className={`h-full rounded-full ${progres.tercapai ? 'bg-gold' : 'bg-gold/70'}`}
          style={{ width: `${progres.persen}%` }}
        />
      </div>
      <p className="mt-1.5 text-[11.5px] text-fg-muted">
        {progres.tercapai ? 'Syarat sudah terpenuhi.' : 'Syarat belum terpenuhi.'}
      </p>
    </div>
  );
}

function teksSyarat(item: DataLevel, formatRp: (angka: number) => string): string {
  if (item.syaratReferral > 0) {
    return `Syarat: total investasi ${formatRp(item.syaratInvestasi)} dan ${item.syaratReferral} anggota diajak.`;
  }
  return `Syarat: total investasi ${formatRp(item.syaratInvestasi)}.`;
}

const LANGKAH_NAIK: { ikon: NamaIkon; judul: string; isi: string }[] = [
  {
    ikon: 'chart-line-up',
    judul: 'Beli paket investasi',
    isi: 'Setiap paket yang berhasil dibeli menambah total investasi Anda. Paket yang sedang berjalan dan yang sudah selesai sama-sama dihitung.',
  },
  {
    ikon: 'users-three',
    judul: 'Ajak anggota baru',
    isi: 'Bagikan kode referral Anda. Anggota yang mendaftar dengan kode tersebut dihitung sebagai anggota yang Anda ajak.',
  },
  {
    ikon: 'medal',
    judul: 'Penuhi kedua syarat',
    isi: 'Level naik setelah total investasi dan jumlah anggota yang diajak memenuhi syarat level berikutnya. Semakin tinggi level, semakin besar benefit yang Anda terima.',
  },
];

function LevelKeanggotaan({
  totalInvestasi,
  jumlahReferral,
  formatRp,
  onKembali,
}: LevelKeanggotaanProps) {
  const status = hitungKeanggotaan(totalInvestasi, jumlahReferral);
  const { level, berikutnya, progresInvestasi, progresReferral } = status;

  return (
    <div className="mt-2 px-6 pb-8">
      <div className="mb-5 flex items-center gap-3">
        <button
          type="button"
          onClick={onKembali}
          aria-label="Kembali ke Profil"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-fg transition-colors hover:border-gold/45 hover:bg-surface-2 active:bg-surface-2"
        >
          <Ikon nama="arrow-left" className="h-5 w-5" />
        </button>
        <h1 className="font-display text-[26px] leading-tight text-fg">Level Keanggotaan</h1>
      </div>

      <p className="mb-4 max-w-[42ch] text-[12.5px] leading-relaxed text-fg-muted">
        Level anggota menunjukkan posisi Anda di Wealthly Capital. Level naik setelah total investasi
        dan jumlah anggota yang Anda ajak memenuhi syarat.
      </p>

      <section
        aria-labelledby="judul-perjalanan"
        className="latar-dalam rounded-2xl border border-gold-kuat/35 bg-surface p-5"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold-kuat/35 bg-gold-kuat/10 text-gold-kuat">
            <Ikon nama="medal" className="h-7 w-7" />
          </span>
          <div className="min-w-0">
            <p className="text-[12px] text-fg-muted">Level Anda saat ini</p>
            <p className="font-display text-[26px] leading-tight text-fg">{level.nama}</p>
          </div>
        </div>

        {berikutnya && progresInvestasi && progresReferral ? (
          <div className="mt-5 border-t border-line pt-4">
            <h2 id="judul-perjalanan" className="text-[14px] font-semibold text-fg">
              Perjalanan dari {level.nama} ke {berikutnya.nama}
            </h2>
            <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
              Penuhi kedua syarat di bawah ini agar level Anda naik ke {berikutnya.nama}.
            </p>

            <div className="mt-4 space-y-4">
              <BarisProgres
                judul="Total investasi"
                progres={progresInvestasi}
                teksNilai={`${formatRp(progresInvestasi.sekarang)} dari ${formatRp(progresInvestasi.target)}`}
              />
              <BarisProgres
                judul="Anggota yang diajak"
                progres={progresReferral}
                teksNilai={`${progresReferral.sekarang} dari ${progresReferral.target} orang`}
              />
            </div>
          </div>
        ) : (
          <div className="mt-5 border-t border-line pt-4">
            <h2 id="judul-perjalanan" className="text-[14px] font-semibold text-fg">
              Anda sudah di level tertinggi
            </h2>
            <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
              Anda sudah mencapai level Premium. Nikmati seluruh benefit yang tersedia.
            </p>
          </div>
        )}
      </section>

      <section aria-labelledby="judul-cara" className="mt-6">
        <h2 id="judul-cara" className="font-display text-[20px] leading-tight text-fg">
          Cara meningkatkan level
        </h2>
        <ol className="mt-3 overflow-hidden rounded-2xl border border-line bg-surface">
          {LANGKAH_NAIK.map((langkah, i) => (
            <li
              key={langkah.judul}
              className="flex gap-3.5 border-b border-line p-4 last:border-b-0"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                <Ikon nama={langkah.ikon} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11.5px] text-fg-muted">Langkah {i + 1}</p>
                <p className="mt-0.5 text-[14px] font-medium text-fg">{langkah.judul}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">{langkah.isi}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="judul-benefit" className="mt-6">
        <h2 id="judul-benefit" className="font-display text-[20px] leading-tight text-fg">
          Benefit setiap level
        </h2>
        <div className="mt-3 space-y-3">
          {DAFTAR_LEVEL.map((item, i) => {
            const sekarang = i === status.indeks;
            return (
              <div
                key={item.nama}
                className={`rounded-2xl border p-4 ${
                  sekarang ? 'border-gold-kuat/45 bg-gold-kuat/[0.06]' : 'border-line bg-surface'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border ${
                        sekarang
                          ? 'border-gold-kuat/35 bg-gold-kuat/10 text-gold-kuat'
                          : 'border-line bg-surface-2 text-fg-muted'
                      }`}
                    >
                      <Ikon nama="medal" className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-[19px] leading-tight text-fg">{item.nama}</h3>
                  </div>
                  {sekarang && (
                    <span className="shrink-0 rounded-md border border-gold-kuat/30 bg-gold-kuat/10 px-2 py-1 text-[11px] font-semibold text-gold-kuat">
                      Level Anda
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-[12px] font-medium text-fg">
                  {teksSyarat(item, formatRp)}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">{item.ringkasan}</p>
                <ul className="mt-3 space-y-2 border-t border-line pt-3">
                  {item.benefit.map((manfaat) => (
                    <li key={manfaat} className="flex items-start gap-2.5">
                      <Ikon nama="check" className="mt-0.5 h-4 w-4 shrink-0 text-gold-kuat" />
                      <span className="text-[12.5px] leading-relaxed text-fg">{manfaat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <p className="mt-5 text-[11.5px] leading-relaxed text-fg-muted">
        Level dihitung otomatis dari data transaksi dan jaringan akun Anda. Syarat dan benefit dapat
        berubah sewaktu-waktu.
      </p>
    </div>
  );
}

export default memo(LevelKeanggotaan);
