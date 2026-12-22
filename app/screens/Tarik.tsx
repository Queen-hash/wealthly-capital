'use client';
import React, { memo, useMemo, useRef, useState } from 'react';
import Ikon from '../components/ui/Ikon';
import Tombol from '../components/ui/Tombol';
import { apiFetch } from '../lib/apiClient';

const MINIMAL_TARIK = 50000;

interface DataPengguna {
  id?: string | number;
  auth_token?: string;
  saldo?: number | string;
  nama_bank?: string;
  no_rekening?: string;
  nama_rekening?: string;
}

interface RiwayatTarik {
  jenis?: string;
  status?: string;
}

interface TarikProps {
  userData: DataPengguna | null;
  formatRp: (angka: number) => string;
  historyData: RiwayatTarik[];
  onKembali: () => void;
  onRekening: () => void;
  onLupaPin: () => void;
  onSukses: (pesan: string) => void;
}

function rapikanPesanServer(pesan: unknown): string {
  const teks = String(pesan || '')
    .replace(/!+/g, '.')
    .trim();
  return teks || 'Pengajuan penarikan gagal diproses. Silakan coba lagi.';
}

function Tarik({
  userData,
  formatRp,
  historyData,
  onKembali,
  onRekening,
  onLupaPin,
  onSukses,
}: TarikProps) {
  const [nominal, setNominal] = useState('');
  const [pin, setPin] = useState('');
  const [tahap, setTahap] = useState<'isi' | 'konfirmasi'>('isi');
  const [galatNominal, setGalatNominal] = useState<string | null>(null);
  const [galatPin, setGalatPin] = useState<string | null>(null);
  const [galatServer, setGalatServer] = useState<string | null>(null);
  const [mengirim, setMengirim] = useState(false);

  const nominalRef = useRef<HTMLInputElement>(null);
  const pinRef = useRef<HTMLInputElement>(null);

  const saldo = Math.max(0, Math.floor(Number(userData?.saldo ?? 0) || 0));
  const nominalAngka = nominal ? Number(nominal) : 0;
  const nominalTampil = nominal ? nominalAngka.toLocaleString('id-ID') : '';

  const namaBank = String(userData?.nama_bank || '').trim();
  const nomorRekening = String(userData?.no_rekening || '').trim();
  const namaRekening = String(userData?.nama_rekening || '').trim();
  const punyaRekening = Boolean(namaBank && nomorRekening && namaRekening);

  const penarikanPending = useMemo(
    () =>
      (historyData || []).some(
        (item) =>
          String(item?.jenis || '').toLowerCase() === 'withdraw' &&
          String(item?.status || '').toLowerCase() === 'pending'
      ),
    [historyData]
  );

  const bisaTarikSemua = saldo >= MINIMAL_TARIK && !penarikanPending;

  const deskripsiNominal = ['petunjuk-nominal-tarik', galatNominal ? 'galat-nominal-tarik' : '']
    .filter(Boolean)
    .join(' ');
  const deskripsiPin = ['petunjuk-pin-tarik', galatPin ? 'galat-pin-tarik' : '']
    .filter(Boolean)
    .join(' ');

  const ubahNominal = (nilai: string) => {
    const digit = nilai.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    setNominal(digit);
    if (galatNominal) setGalatNominal(null);
    if (galatServer) setGalatServer(null);
  };

  const isiSemua = () => {
    if (!bisaTarikSemua) return;
    setNominal(String(saldo));
    setGalatNominal(null);
    setGalatServer(null);
  };

  const ubahPin = (nilai: string) => {
    setPin(nilai.replace(/\D/g, '').slice(0, 6));
    if (galatPin) setGalatPin(null);
    if (galatServer) setGalatServer(null);
  };

  const tinjau = () => {
    setGalatServer(null);

    if (!nominal || Number.isNaN(nominalAngka) || nominalAngka <= 0) {
      setGalatNominal(`Masukkan nominal penarikan. Minimal ${formatRp(MINIMAL_TARIK)}.`);
      nominalRef.current?.focus();
      return;
    }
    if (nominalAngka < MINIMAL_TARIK) {
      setGalatNominal(`Minimal penarikan ${formatRp(MINIMAL_TARIK)}.`);
      nominalRef.current?.focus();
      return;
    }
    if (nominalAngka > saldo) {
      setGalatNominal(`Nominal melebihi saldo tersedia (${formatRp(saldo)}).`);
      nominalRef.current?.focus();
      return;
    }
    if (!punyaRekening) {
      setGalatServer('Tambahkan rekening tujuan terlebih dahulu sebelum mengajukan penarikan.');
      return;
    }
    if (pin.length !== 6) {
      setGalatPin('Masukkan PIN transaksi 6 angka.');
      pinRef.current?.focus();
      return;
    }

    setGalatNominal(null);
    setGalatPin(null);
    setTahap('konfirmasi');
  };

  const kirimPenarikan = async () => {
    if (mengirim || !punyaRekening || penarikanPending) return;

    setGalatServer(null);
    setMengirim(true);
    try {
      const data = await apiFetch('/withdraw.php', {
        token: String(userData?.auth_token || ''),
        body: {
          id_user: userData?.id,
          auth_token: userData?.auth_token,
          pin,
          nominal: nominalAngka,
          metode: `${namaBank} - ${nomorRekening} a.n ${namaRekening}`,
        },
      });

      if (data?.status === 'success') {
        onSukses(
          'Pengajuan penarikan berhasil dikirim. Saldo telah dipotong dan penarikan menunggu persetujuan admin.'
        );
        return;
      }

      const pesan = rapikanPesanServer(data?.pesan);
      if (/pin/i.test(pesan)) {
        setTahap('isi');
        setGalatPin(pesan);
        window.setTimeout(() => pinRef.current?.focus(), 0);
      } else {
        setGalatServer(pesan);
      }
    } catch {
      setGalatServer('Tidak dapat terhubung ke server. Periksa koneksi Anda lalu coba lagi.');
    } finally {
      setMengirim(false);
    }
  };

  const saldoSetelah = Math.max(0, saldo - nominalAngka);

  return (
    <div className="mt-2 px-6 pb-8">
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={onKembali}
          aria-label="Kembali ke Beranda"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-fg transition-colors hover:border-gold/45 hover:bg-surface-2 active:bg-surface-2"
        >
          <Ikon nama="arrow-left" className="h-5 w-5" />
        </button>
        <h1 className="font-display text-[26px] leading-tight text-fg">Tarik Dana</h1>
      </div>

      <p className="mb-5 max-w-[40ch] text-[12.5px] leading-relaxed text-fg-muted">
        Pindahkan saldo ke rekening terdaftar. Pengajuan diproses admin setelah dikonfirmasi.
      </p>

      {penarikanPending && (
        <div
          id="pemberitahuan-pending"
          role="status"
          className="mb-5 flex gap-3 rounded-2xl border border-gold-kuat/35 bg-gold-kuat/10 p-4"
        >
          <span className="mt-0.5 shrink-0 text-gold-kuat">
            <Ikon nama="info" className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-fg">Pengajuan penarikan sedang diproses</p>
            <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
              Tunggu pengajuan sebelumnya selesai diproses admin sebelum mengajukan penarikan baru.
            </p>
          </div>
        </div>
      )}

      {tahap === 'isi' ? (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            tinjau();
          }}
        >
          <section
            aria-labelledby="judul-saldo-tersedia"
            className="latar-dalam rounded-2xl border border-gold-kuat/35 bg-surface p-5"
          >
            <p id="judul-saldo-tersedia" className="text-[12px] text-fg-muted">
              Saldo tersedia
            </p>
            <p className="angka mt-1 font-display text-[34px] leading-none tracking-tight text-fg">
              {formatRp(saldo)}
            </p>

            <div className="mt-4 border-t border-line pt-4">
              <label
                htmlFor="nominal-tarik"
                className="block text-[12.5px] font-medium tracking-wide text-fg-muted"
              >
                Nominal penarikan
              </label>

              <div className="mt-2 flex items-center gap-2 border-b-2 border-line-strong pb-2 transition-colors focus-within:border-gold-kuat focus-within:ring-2 focus-within:ring-gold-kuat/25">
                <span aria-hidden="true" className="font-display text-[24px] leading-none text-fg-muted">
                  Rp
                </span>
                <input
                  ref={nominalRef}
                  id="nominal-tarik"
                  name="nominal-tarik"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="0"
                  value={nominalTampil}
                  onChange={(e) => ubahNominal(e.target.value)}
                  aria-invalid={galatNominal ? true : undefined}
                  aria-describedby={deskripsiNominal}
                  className="angka w-full min-w-0 bg-transparent font-display text-[32px] leading-none tracking-tight text-fg placeholder:text-fg-muted outline-none"
                />
              </div>

              {galatNominal && (
                <p id="galat-nominal-tarik" role="alert" className="mt-2 text-[12.5px] text-danger">
                  {galatNominal}
                </p>
              )}

              <div className="mt-1 flex min-h-11 items-center justify-between gap-3">
                <p id="petunjuk-nominal-tarik" className="text-[11.5px] leading-relaxed text-fg-muted">
                  Minimal penarikan {formatRp(MINIMAL_TARIK)}.
                </p>
                <button
                  type="button"
                  onClick={isiSemua}
                  disabled={!bisaTarikSemua}
                  className="inline-flex h-11 shrink-0 items-center rounded-lg px-2 text-[12.5px] font-semibold text-gold-kuat transition-colors hover:text-fg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Tarik semua
                </button>
              </div>
            </div>

            <p className="mt-3 border-t border-line pt-3 text-[11.5px] leading-relaxed text-fg-muted">
              Saldo dipotong saat pengajuan dibuat dan penarikan menunggu persetujuan admin. Hanya
              satu pengajuan dapat berjalan dalam satu waktu.
            </p>
          </section>

          <section aria-labelledby="judul-pin-tarik" className="mt-5">
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <label
                htmlFor="pin-tarik"
                id="judul-pin-tarik"
                className="text-[12.5px] font-medium tracking-wide text-fg-muted"
              >
                PIN transaksi
              </label>
              <span id="petunjuk-pin-tarik" className="text-[11px] text-fg-muted">
                6 angka
              </span>
            </div>

            <div
              className={`flex items-center rounded-xl border bg-surface px-3.5 transition-colors focus-within:border-gold-kuat focus-within:ring-2 focus-within:ring-gold-kuat/25 ${
                galatPin ? 'border-danger/70' : 'border-line-strong'
              }`}
            >
              <input
                ref={pinRef}
                id="pin-tarik"
                name="pin-tarik"
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                maxLength={6}
                placeholder="••••••"
                value={pin}
                onChange={(e) => ubahPin(e.target.value)}
                aria-invalid={galatPin ? true : undefined}
                aria-describedby={deskripsiPin}
                className="h-12 w-full bg-transparent text-center text-[18px] font-semibold tracking-[0.4em] text-fg placeholder:text-fg-muted outline-none"
              />
            </div>

            {galatPin && (
              <p id="galat-pin-tarik" role="alert" className="mt-1.5 text-[12px] text-danger">
                {galatPin}
              </p>
            )}

            <button
              type="button"
              onClick={onLupaPin}
              className="mt-1 inline-flex min-h-11 items-center text-[12px] font-medium text-gold-kuat underline-offset-2 hover:underline"
            >
              Lupa PIN? Atur di Keamanan &amp; PIN
            </button>
          </section>

          <section aria-labelledby="judul-rekening-tujuan" className="mt-2 border-t border-line pt-4">
            <h2 id="judul-rekening-tujuan" className="text-[13px] font-medium text-fg">
              Rekening tujuan
            </h2>

            {punyaRekening ? (
              <div className="mt-2 flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                  <Ikon nama="bank" className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold text-fg">{namaBank}</p>
                  <p className="angka mt-0.5 break-all text-[12.5px] text-fg-muted">
                    {nomorRekening}
                  </p>
                  <p className="break-words text-[12px] text-fg-muted">a.n. {namaRekening}</p>
                </div>
                <button
                  type="button"
                  onClick={onRekening}
                  className="inline-flex h-11 shrink-0 items-center rounded-lg px-2 text-[12.5px] font-semibold text-gold-kuat transition-colors hover:text-fg"
                >
                  Ubah
                </button>
              </div>
            ) : (
              <div className="mt-2">
                <p className="text-[13px] font-medium text-fg">Rekening tujuan belum ditambahkan.</p>
                <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
                  Tambahkan rekening agar penarikan dapat diajukan.
                </p>
                <Tombol variasi="kedua" penuh type="button" onClick={onRekening} className="mt-3">
                  <Ikon nama="bank" className="h-5 w-5" />
                  Tambahkan rekening tujuan
                </Tombol>
              </div>
            )}
          </section>

          {galatServer && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-danger/35 bg-danger/10 px-4 py-3 text-[12.5px] leading-relaxed text-danger"
            >
              {galatServer}
            </div>
          )}

          <Tombol
            type="submit"
            penuh
            className="mt-5"
            disabled={!punyaRekening || penarikanPending}
            aria-describedby={penarikanPending ? 'pemberitahuan-pending' : undefined}
          >
            Tinjau penarikan
          </Tombol>
        </form>
      ) : (
        <section
          aria-labelledby="judul-konfirmasi-tarik"
          className="latar-dalam rounded-2xl border border-gold-kuat/35 bg-surface p-5"
        >
          <h2 id="judul-konfirmasi-tarik" className="font-display text-[24px] leading-tight text-fg">
            Konfirmasi penarikan
          </h2>
          <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
            Periksa nominal dan rekening tujuan sebelum mengirim pengajuan.
          </p>

          <dl className="mt-4 space-y-3 border-y border-line py-4">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[12px] text-fg-muted">Nominal</dt>
              <dd className="angka text-[15px] font-semibold text-fg">{formatRp(nominalAngka)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="shrink-0 text-[12px] text-fg-muted">Rekening tujuan</dt>
              <dd className="min-w-0 text-right">
                <span className="block text-[13.5px] font-semibold text-fg">{namaBank}</span>
                <span className="angka block break-all text-[12.5px] text-fg">{nomorRekening}</span>
                <span className="block break-words text-[12px] text-fg-muted">a.n. {namaRekening}</span>
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[12px] text-fg-muted">Saldo saat ini</dt>
              <dd className="angka text-[12.5px] text-fg">{formatRp(saldo)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[12px] text-fg-muted">Saldo setelah pengajuan</dt>
              <dd className="angka text-[12.5px] font-semibold text-fg">{formatRp(saldoSetelah)}</dd>
            </div>
          </dl>

          <div className="mt-4 flex gap-3 rounded-xl border border-gold-kuat/35 bg-gold-kuat/10 p-3.5">
            <span className="mt-0.5 shrink-0 text-gold-kuat">
              <Ikon nama="info" className="h-4 w-4" />
            </span>
            <p className="text-[11.5px] leading-relaxed text-fg-muted">
              Saldo dipotong saat pengajuan dikirim. Penarikan menunggu persetujuan admin.
            </p>
          </div>

          {galatServer && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-danger/35 bg-danger/10 px-4 py-3 text-[12.5px] leading-relaxed text-danger"
            >
              {galatServer}
            </div>
          )}

          <Tombol
            type="button"
            penuh
            memuat={mengirim}
            disabled={mengirim}
            className="mt-5"
            onClick={kirimPenarikan}
          >
            Konfirmasi penarikan
          </Tombol>
          <Tombol
            type="button"
            variasi="kedua"
            penuh
            disabled={mengirim}
            className="mt-2.5"
            onClick={() => {
              setGalatServer(null);
              setTahap('isi');
            }}
          >
            Ubah data
          </Tombol>
        </section>
      )}
    </div>
  );
}

export default memo(Tarik);
