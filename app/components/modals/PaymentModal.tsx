'use client';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { apiFetch, bacaToken } from '../../lib/apiClient';
import { formatRp } from '../../lib/formatRupiah';
import Ikon from '../ui/Ikon';
import Tombol from '../ui/Tombol';

// Batas ukuran bukti pembayaran yang diunggah anggota.
const MAKS_UKURAN_BUKTI = 5 * 1024 * 1024;

interface DataPembayaran {
  referenceId: string;
  nominal: string;
  metode: string;
}

interface PaymentModalProps {
  pembayaran: DataPembayaran | null;
  setPembayaran: (val: DataPembayaran | null) => void;
  isDarkMode: boolean;
  themeText: string;
  borderColor: string;
  subText: string;
  setPopupMsg: (msg: string | null) => void;
  setActiveTab: (tab: string) => void;
}

interface DataRekening {
  nama: string;
  nomor: string;
  atasNama: string;
}

export default function PaymentModal({
  pembayaran,
  setPembayaran,
  setPopupMsg,
  setActiveTab,
}: PaymentModalProps) {
  const qrisData = pembayaran?.referenceId ?? null;
  const paymentMethod = pembayaran?.metode ?? 'qris';
  const nominal = pembayaran?.nominal;
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [statusPengaturan, setStatusPengaturan] = useState<'memuat' | 'siap' | 'galat'>('memuat');
  const [rekening, setRekening] = useState<DataRekening | null>(null);
  const [qrisGambar, setQrisGambar] = useState<string | null>(null);
  const [percobaan, setPercobaan] = useState(0);
  const [galatBukti, setGalatBukti] = useState<string | null>(null);
  const [mengunggah, setMengunggah] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const tombolTutupRef = useRef<HTMLButtonElement>(null);
  const asalFokus = useRef<Element | null>(null);

  const tutup = useCallback(() => {
    setPembayaran(null);
    setProofFile(null);
    setQrisGambar(null);
    setRekening(null);
    setStatusPengaturan('memuat');
    setPercobaan(0);
    setGalatBukti(null);
  }, [setPembayaran]);

  // Ambil data pembayaran resmi dari server. Tidak ada rekening atau QRIS cadangan.
  useEffect(() => {
    if (!qrisData) return;
    let batal = false;

    const muat = async () => {
      try {
        const data = await apiFetch('/get_pengaturan.php', { method: 'GET', auth: false });
        if (batal) return;
        if (!data || data.status !== 'success' || !data.data) {
          setStatusPengaturan('galat');
          return;
        }

        const d = data.data;
        if (paymentMethod === 'qris') {
          const gambar = typeof d.qris_gambar === 'string' ? d.qris_gambar.trim() : '';
          if (!gambar) {
            setStatusPengaturan('galat');
            return;
          }
          setQrisGambar(gambar);
          setStatusPengaturan('siap');
          return;
        }

        const nama = typeof d.bank_nama === 'string' ? d.bank_nama.trim() : '';
        const nomor = typeof d.bank_nomor === 'string' ? d.bank_nomor.trim() : '';
        const atasNama = typeof d.bank_atas_nama === 'string' ? d.bank_atas_nama.trim() : '';
        if (!nama || !nomor || !atasNama) {
          setStatusPengaturan('galat');
          return;
        }
        setRekening({ nama, nomor, atasNama });
        setStatusPengaturan('siap');
      } catch {
        if (!batal) setStatusPengaturan('galat');
      }
    };

    muat();
    return () => {
      batal = true;
    };
  }, [qrisData, paymentMethod, percobaan]);

  // Fokus masuk ke dialog, Tab berputar di dalam, Escape menutup, fokus kembali setelah ditutup.
  useEffect(() => {
    if (!qrisData) return;
    asalFokus.current = document.activeElement;
    tombolTutupRef.current?.focus();

    const saatTekanTombol = (e: KeyboardEvent) => {
      // Saat pemberitahuan terbuka, biarkan pemberitahuan yang menangani tombol.
      if (document.querySelector('[role="alertdialog"]')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        tutup();
        return;
      }

      if (e.key !== 'Tab' || !dialogRef.current) return;
      const daftarFokus = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), a[href], select:not([disabled]), textarea:not([disabled])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (daftarFokus.length === 0) return;

      const pertama = daftarFokus[0];
      const terakhir = daftarFokus[daftarFokus.length - 1];
      if (e.shiftKey && document.activeElement === pertama) {
        e.preventDefault();
        terakhir.focus();
      } else if (!e.shiftKey && document.activeElement === terakhir) {
        e.preventDefault();
        pertama.focus();
      }
    };

    document.addEventListener('keydown', saatTekanTombol);
    return () => {
      document.removeEventListener('keydown', saatTekanTombol);
      const asal = asalFokus.current as HTMLElement | null;
      asal?.focus?.();
    };
  }, [qrisData, tutup]);

  if (!qrisData) return null;

  const nominalAngka = nominal ? Number(nominal) : 0;
  const tampilNominal = nominalAngka > 0 ? formatRp(nominalAngka) : null;
  const memakaiQris = paymentMethod === 'qris';
  const dataSiap = statusPengaturan === 'siap';

  const pilihBerkas = (e: React.ChangeEvent<HTMLInputElement>) => {
    const berkas = e.target.files ? e.target.files[0] : null;
    if (!berkas) {
      setProofFile(null);
      return;
    }
    if (!berkas.type.startsWith('image/')) {
      setProofFile(null);
      setGalatBukti('Format berkas harus JPG, PNG, atau WEBP.');
      e.target.value = '';
      return;
    }
    if (berkas.size > MAKS_UKURAN_BUKTI) {
      setProofFile(null);
      setGalatBukti('Ukuran berkas maksimal 5 MB.');
      e.target.value = '';
      return;
    }
    setProofFile(berkas);
    setGalatBukti(null);
  };

  const kirimBukti = async () => {
    if (mengunggah) return;
    if (!proofFile) {
      setGalatBukti('Pilih bukti pembayaran terlebih dahulu.');
      return;
    }
    setGalatBukti(null);

    const token = bacaToken();
    if (!token) {
      setPopupMsg('Sesi Anda berakhir. Silakan masuk kembali.');
      return;
    }

    const formData = new FormData();
    formData.append('bukti', proofFile);
    formData.append('reference_id', qrisData);
    formData.append('auth_token', token);

    setMengunggah(true);
    try {
      const data = await apiFetch('/upload_bukti.php', { token, body: formData });
      if (!data) {
        setPopupMsg('Bukti pembayaran gagal dikirim. Silakan coba lagi.');
        return;
      }
      if (data.status === 'success') {
        tutup();
        setPopupMsg('Bukti pembayaran berhasil dikirim. Konfirmasi akan diproses oleh admin.');
        setActiveTab('portfolio');
      } else {
        setPopupMsg(
          `Bukti pembayaran gagal dikirim. ${data.pesan || 'Silakan coba lagi.'}`
        );
      }
    } catch {
      setPopupMsg('Tidak dapat terhubung ke server. Periksa koneksi Anda lalu coba lagi.');
    } finally {
      setMengunggah(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-tirai/75 p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-bayar"
        aria-describedby="keterangan-bayar"
        className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-gold-kuat/35 bg-surface p-5 text-fg"
      >
        <button
          ref={tombolTutupRef}
          type="button"
          onClick={tutup}
          aria-label="Tutup jendela pembayaran"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-xl text-fg-muted transition-colors hover:bg-surface-2 hover:text-fg"
        >
          <Ikon nama="x" className="h-5 w-5" />
        </button>

        <div className="pr-10">
          <h2 id="judul-bayar" className="font-display text-[24px] leading-tight text-fg">
            Selesaikan pembayaran
          </h2>
          <p id="keterangan-bayar" className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
            {memakaiQris
              ? 'Pindai kode QRIS, lalu unggah bukti pembayaran.'
              : 'Transfer ke rekening resmi, lalu unggah bukti pembayaran.'}
          </p>
        </div>

        <dl className="mt-4 space-y-2 border-y border-line py-3">
          {tampilNominal && (
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[12px] text-fg-muted">Nominal</dt>
              <dd className="angka text-[14px] font-semibold text-fg">{tampilNominal}</dd>
            </div>
          )}
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[12px] text-fg-muted">Nomor referensi</dt>
            <dd className="break-all text-right text-[14px] font-semibold text-gold-kuat">
              {qrisData}
            </dd>
          </div>
        </dl>

        <div className="mt-4">
          {statusPengaturan === 'memuat' && (
            <div
              role="status"
              className="flex h-56 flex-col items-center justify-center gap-3 rounded-xl border border-line bg-surface-2"
            >
              <Ikon nama="circle-notch" className="h-6 w-6 animate-spin text-gold-kuat" />
              <p className="text-[12.5px] text-fg-muted">
                {memakaiQris ? 'Memuat kode QRIS...' : 'Memuat rekening tujuan...'}
              </p>
            </div>
          )}

          {statusPengaturan === 'galat' && (
            <div
              role="alert"
              className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-xl border border-danger/35 bg-danger/10 p-4 text-center"
            >
              <p className="text-[13px] font-medium text-fg">
                {memakaiQris
                  ? 'Kode QRIS belum dapat dimuat.'
                  : 'Rekening tujuan belum dapat dimuat.'}
              </p>
              <p className="max-w-[34ch] text-[11.5px] leading-relaxed text-fg-muted">
                Periksa koneksi Anda, lalu coba muat ulang.
              </p>
              <Tombol
                variasi="kedua"
                type="button"
                onClick={() => {
                  setStatusPengaturan('memuat');
                  setPercobaan((n) => n + 1);
                }}
              >
                Coba lagi
              </Tombol>
            </div>
          )}

          {statusPengaturan === 'siap' && memakaiQris && qrisGambar && (
            <div className="flex flex-col items-center gap-2">
              <Image
                src={qrisGambar}
                alt={`Kode QRIS untuk nomor referensi ${qrisData}`}
                width={208}
                height={208}
                unoptimized
                className="h-52 w-52 rounded-xl border border-line bg-white p-2 object-contain"
              />
            </div>
          )}

          {statusPengaturan === 'siap' && !memakaiQris && rekening && (
            <div className="rounded-xl border border-line bg-surface-2 p-4 text-center">
              <p className="text-[12px] text-fg-muted">Bank {rekening.nama}</p>
              <p className="angka mt-1 break-all text-[22px] font-semibold tracking-wide text-fg">
                {rekening.nomor}
              </p>
              <p className="mt-1 text-[12px] text-fg-muted">a.n. {rekening.atasNama}</p>
            </div>
          )}
        </div>

        <div className="mt-4">
          <label
            htmlFor="bukti-transfer"
            className="mb-1.5 block text-[12.5px] font-medium text-fg-muted"
          >
            Bukti pembayaran <span>(wajib)</span>
          </label>
          <input
            id="bukti-transfer"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={pilihBerkas}
            aria-invalid={galatBukti ? true : undefined}
            aria-describedby={`petunjuk-bukti${galatBukti ? ' galat-bukti' : ''}`}
            className="block w-full cursor-pointer rounded-xl border border-line-strong bg-surface-2 text-[12.5px] text-fg-muted file:mr-3 file:cursor-pointer file:border-0 file:bg-transparent file:px-4 file:py-3 file:text-[13px] file:font-medium file:text-fg hover:border-gold/45"
          />
          {galatBukti && (
            <p id="galat-bukti" role="alert" className="mt-1.5 text-[12px] text-danger">
              {galatBukti}
            </p>
          )}
          <p id="petunjuk-bukti" className="mt-1.5 text-[11.5px] leading-relaxed text-fg-muted">
            Format JPG, PNG, atau WEBP. Ukuran maksimal 5 MB.
          </p>
        </div>

        <Tombol
          type="button"
          penuh
          memuat={mengunggah}
          disabled={!dataSiap || mengunggah}
          onClick={kirimBukti}
          className="mt-4"
        >
          Kirim bukti pembayaran
        </Tombol>
      </div>
    </div>
  );
}
