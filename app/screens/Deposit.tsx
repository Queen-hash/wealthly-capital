'use client';
import React, { memo, useState } from 'react';
import Ikon, { type NamaIkon } from '../components/ui/Ikon';
import Tombol from '../components/ui/Tombol';
import { apiFetch } from '../lib/apiClient';

// Batas dan pilihan cepat disamakan dengan ambang level keanggotaan.
const MINIMAL_DEPOSIT = 50000;
const NOMINAL_CEPAT = [100000, 500000, 1000000, 5000000];

interface DataPengguna {
  id?: string | number;
  auth_token?: string;
}

interface DepositProps {
  userData: DataPengguna | null;
  formatRp: (angka: number) => string;
  onKembali: () => void;
  onBerhasil: (pembayaran: { referenceId: string; nominal: string; metode: string }) => void;
  onPesan: (pesan: string | null) => void;
}

const METODE: { nilai: string; id: string; ikon: NamaIkon; judul: string; isi: string }[] = [
  {
    nilai: 'qris',
    id: 'metode-qris',
    ikon: 'qr-code',
    judul: 'QRIS',
    isi: 'Pindai kode QR dengan aplikasi bank atau dompet digital.',
  },
  {
    nilai: 'va',
    id: 'metode-va',
    ikon: 'bank',
    judul: 'Transfer bank',
    isi: 'Transfer ke rekening resmi, lalu unggah bukti pembayaran.',
  },
];

function Deposit({
  userData,
  formatRp,
  onKembali,
  onBerhasil,
  onPesan,
}: DepositProps) {
  const [depositAmount, setDepositAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('qris');
  const [galatNominal, setGalatNominal] = useState<string | null>(null);
  const [memproses, setMemproses] = useState(false);

  const nominalAngka = depositAmount ? Number(depositAmount) : 0;
  const nominalTampil = depositAmount ? Number(depositAmount).toLocaleString('id-ID') : '';
  const deskripsiNominal = `petunjuk-nominal${galatNominal ? ' galat-nominal' : ''}`;

  const ubahNominal = (nilai: string) => {
    const digit = nilai.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    setDepositAmount(digit);
    if (galatNominal) setGalatNominal(null);
  };

  const lanjutkan = async () => {
    if (memproses) return;

    if (!depositAmount || Number.isNaN(nominalAngka) || nominalAngka < MINIMAL_DEPOSIT) {
      setGalatNominal(`Minimal deposit ${formatRp(MINIMAL_DEPOSIT)}. Masukkan nominal yang valid.`);
      return;
    }

    setGalatNominal(null);
    setMemproses(true);
    try {
      const data = await apiFetch('/deposit.php', {
        token: String(userData?.auth_token || ''),
        body: {
          id_user: userData?.id,
          auth_token: userData?.auth_token,
          nominal: depositAmount,
          metode: paymentMethod,
        },
      });

      if (data?.status === 'success') {
        onBerhasil({ referenceId: String(data.reference_id), nominal: depositAmount, metode: paymentMethod });
      } else {
        onPesan(data?.pesan || 'Permintaan deposit gagal diproses. Silakan coba lagi.');
      }
    } catch {
      onPesan('Tidak dapat terhubung ke server. Periksa koneksi Anda lalu coba lagi.');
    } finally {
      setMemproses(false);
    }
  };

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
        <h1 className="font-display text-[26px] leading-tight text-fg">Deposit Dana</h1>
      </div>

      <p className="mb-5 max-w-[40ch] text-[12.5px] leading-relaxed text-fg-muted">
        Isi nominal dan pilih metode pembayaran. Saldo bertambah setelah admin memverifikasi bukti
        pembayaran.
      </p>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          lanjutkan();
        }}
      >
        <section
          aria-labelledby="judul-nominal"
          className="latar-dalam rounded-2xl border border-gold-kuat/35 bg-surface p-5"
        >
          <label
            htmlFor="nominal-deposit"
            id="judul-nominal"
            className="block text-[12.5px] font-medium tracking-wide text-fg-muted"
          >
            Nominal deposit
          </label>

          <div className="mt-2 flex items-center gap-2 border-b-2 border-line-strong pb-2 transition-colors focus-within:border-gold-kuat focus-within:ring-2 focus-within:ring-gold-kuat/25">
            <span aria-hidden="true" className="font-display text-[24px] leading-none text-fg-muted">
              Rp
            </span>
            <input
              id="nominal-deposit"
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
            <p id="galat-nominal" role="alert" className="mt-2 text-[12.5px] text-danger">
              {galatNominal}
            </p>
          )}

          <div className="mt-3 grid grid-cols-2 gap-2">
            {NOMINAL_CEPAT.map((nom) => {
              const terpilih = nominalAngka === nom;
              return (
                <button
                  key={nom}
                  type="button"
                  aria-pressed={terpilih}
                  onClick={() => ubahNominal(String(nom))}
                  className={`angka h-11 rounded-xl border px-3 text-[12.5px] font-medium transition-colors ${
                    terpilih
                      ? 'border-gold-kuat/60 bg-gold-kuat/10 text-gold-kuat'
                      : 'border-line bg-surface-2 text-fg hover:border-gold/45'
                  }`}
                >
                  {formatRp(nom)}
                </button>
              );
            })}
          </div>

          <p id="petunjuk-nominal" className="mt-3 text-[11.5px] leading-relaxed text-fg-muted">
            Minimal deposit {formatRp(MINIMAL_DEPOSIT)}. Deposit yang berhasil masuk ke saldo dan
            bisa dipakai membeli paket investasi.
          </p>
        </section>

        <fieldset className="mt-6">
          <legend className="mb-2 text-[13px] font-medium text-fg">Metode pembayaran</legend>
          <div className="flex flex-col gap-2.5">
            {METODE.map((item) => {
              const terpilih = paymentMethod === item.nilai;
              const idKeterangan = `${item.id}-keterangan`;
              return (
                <label
                  key={item.nilai}
                  htmlFor={item.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-colors ${
                    terpilih
                      ? 'border-gold-kuat/60 bg-surface-2'
                      : 'border-line bg-surface hover:border-gold/45'
                  }`}
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border ${
                      terpilih
                        ? 'border-gold-kuat/40 bg-gold-kuat/10 text-gold-kuat'
                        : 'border-line bg-surface-2 text-fg-muted'
                    }`}
                  >
                    <Ikon nama={item.ikon} className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-semibold text-fg">{item.judul}</span>
                    <span
                      id={idKeterangan}
                      className="mt-0.5 block text-[11.5px] leading-relaxed text-fg-muted"
                    >
                      {item.isi}
                    </span>
                  </span>
                  <input
                    id={item.id}
                    type="radio"
                    name="metode-deposit"
                    value={item.nilai}
                    checked={terpilih}
                    onChange={() => setPaymentMethod(item.nilai)}
                    aria-describedby={idKeterangan}
                    className="h-5 w-5 shrink-0 accent-[var(--color-gold-kuat)]"
                  />
                </label>
              );
            })}
          </div>
        </fieldset>

        <Tombol type="submit" penuh memuat={memproses} className="mt-6">
          Lanjutkan pembayaran
        </Tombol>
      </form>
    </div>
  );
}

export default memo(Deposit);
