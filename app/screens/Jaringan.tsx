'use client';
import React, { memo, useState, useSyncExternalStore } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import Tombol from '../components/ui/Tombol';

/*
  Jaringan Referral.
  Arah desain: catatan keuangan formal dengan palet navy dan emas.
  Satu fokus layar: kartu kode referral. Setelah itu tabel komisi dan struktur jaringan.
  Dial: ENERGY 2 / RHYTHM 2 / MOTION 1.
*/

export interface Anggota {
  username: string;
  level?: string;
  induk?: string;
}

export interface DataJaringan {
  level_1: Anggota[];
  level_2: Anggota[];
  level_3: Anggota[];
}

type Status = 'memuat' | 'siap' | 'galat';
type Tingkat = 1 | 2 | 3;

interface JaringanProps {
  namaPengguna: string;
  kodeReferral: string;
  data: DataJaringan;
  status: Status;
  muatUlang: () => void;
  onPesan: (pesan: string) => void;
}

const KOMISI = [
  {
    tingkat: 1,
    persen: '30%',
    keterangan: 'Anggota yang Anda undang secara langsung.',
    contoh: 'Contoh: pembelian paket Rp 500.000 menghasilkan komisi Rp 150.000.',
  },
  {
    tingkat: 2,
    persen: '5%',
    keterangan: 'Anggota yang diundang oleh anggota Level 1 Anda. Anggota Level 1 tetap menerima 30%.',
    contoh: 'Contoh: pembelian paket Rp 500.000 oleh anggota Level 2 menghasilkan komisi Rp 25.000.',
  },
  {
    tingkat: 3,
    persen: '0%',
    keterangan: 'Anggota yang diundang oleh anggota Level 2 Anda. Anggota Level 3 tetap tercatat dalam jaringan, tetapi tingkat ini belum memiliki komisi.',
    contoh: null,
  },
] as const;

const PESAN_KOSONG: Record<Tingkat, string> = {
  1: 'Bagikan kode referral Anda. Pendaftar yang menggunakan kode tersebut akan tercatat pada Level 1.',
  2: 'Anggota Level 2 akan tercatat setelah anggota Level 1 mengundang pendaftar baru dengan kode referral mereka.',
  3: 'Anggota Level 3 akan tercatat setelah anggota Level 2 mengundang pendaftar baru dengan kode referral mereka.',
};

// Papan klip browser butuh koneksi aman. Di jaringan lokal (HTTP) pakai cara lama.
async function salinTeks(teks: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(teks);
      return true;
    }
  } catch {
    // Lanjut ke cara lama di bawah.
  }
  try {
    const area = document.createElement('textarea');
    area.value = teks;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const berhasil = document.execCommand('copy');
    document.body.removeChild(area);
    return berhasil;
  } catch {
    return false;
  }
}

function KerangkaBaris() {
  return (
    <div aria-hidden="true" className="flex items-center gap-3 border-b border-line px-4 py-4 last:border-b-0">
      <div className="h-3 w-5 shrink-0 rounded bg-surface-2" />
      <div className="min-w-0 flex-1">
        <div className="h-3.5 w-2/5 rounded bg-surface-2" />
        <div className="mt-2 h-3 w-1/4 rounded bg-surface-2" />
      </div>
    </div>
  );
}

function PuncakJaringan({ nama, kode }: { nama: string; kode: string }) {
  return (
    <div className="border-b border-line bg-surface-2 px-4 py-3.5">
      <p className="text-[11px] font-medium text-fg-muted">Pemilik jaringan</p>
      <p className="mt-0.5 truncate text-[14px] font-semibold text-fg">{nama || 'Akun Anda'}</p>
      <p className="mt-0.5 truncate font-mono text-[11px] text-gold-kuat">{kode || '-----'}</p>
    </div>
  );
}

const langgananKosong = () => () => {};

function cekBisaBagikan() {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

function cekBisaBagikanServer() {
  return false;
}

function keteranganAnggota(orang: Anggota, tingkat: Tingkat) {
  if (tingkat === 1) return 'Diundang langsung oleh Anda';
  if (orang.induk) return `Diundang oleh ${orang.induk}`;
  return `Tercatat pada Level ${tingkat}`;
}

function Jaringan({
  namaPengguna,
  kodeReferral,
  data,
  status,
  muatUlang,
  onPesan,
}: JaringanProps) {
  const [tersalin, setTersalin] = useState(false);
  const [pilihan, setPilihan] = useState<Tingkat>(1);
  const kode = kodeReferral || '';
  // navigator.share hanya ada di sebagian browser; tombol hanya tampil bila tersedia.
  // Nilai server false dulu, lalu berubah di browser tanpa hydration mismatch.
  const bisaBagikan = useSyncExternalStore(langgananKosong, cekBisaBagikan, cekBisaBagikanServer);

  const salin = async () => {
    if (!kode) return;
    const berhasil = await salinTeks(kode);
    if (berhasil) {
      setTersalin(true);
      setTimeout(() => setTersalin(false), 2200);
    } else {
      onPesan('Kode referral gagal disalin. Silakan salin kode secara manual.');
    }
  };

  const bagikan = async () => {
    if (!kode || !bisaBagikan) return;
    try {
      await navigator.share({
        title: 'Wealthly Capital',
        text: `Silakan mendaftar di Wealthly Capital menggunakan kode referral berikut: ${kode}`,
      });
    } catch (e) {
      // Pengguna menutup lembar bagikan bukan galat.
      if (e instanceof DOMException && e.name === 'AbortError') return;
      onPesan('Lembar bagikan gagal dibuka. Gunakan tombol Salin kode.');
    }
  };

  const daftarPerTingkat: Record<Tingkat, Anggota[]> = {
    1: data?.level_1 ?? [],
    2: data?.level_2 ?? [],
    3: data?.level_3 ?? [],
  };
  const daftar = daftarPerTingkat[pilihan];
  const totalAnggota = daftarPerTingkat[1].length + daftarPerTingkat[2].length + daftarPerTingkat[3].length;

  return (
    <div className="pb-2">
      <section className="px-6" aria-labelledby="judul-jaringan">
        <h1 id="judul-jaringan" className="font-display text-[28px] leading-tight text-fg">
          Jaringan Referral
        </h1>
        <p className="mt-1.5 max-w-[38ch] text-[12.5px] leading-relaxed text-fg-muted">
          Bagikan kode referral Anda. Setiap pendaftar yang menggunakan kode tersebut akan tercatat dalam jaringan Anda.
        </p>

        <div className="latar-dalam mt-5 rounded-3xl border border-line bg-surface">
          <div className="px-5 pb-4 pt-5">
            <h2 className="text-[12.5px] font-medium text-fg-muted">Kode referral Anda</h2>
            <p className="mt-2 break-all font-mono text-[24px] font-semibold leading-tight tracking-[0.14em] text-gold-kuat">
              {kode || '-----'}
            </p>
          </div>

          {/* Garis putus-putus memisahkan identitas kode dari aksinya, seperti sobokan undangan. */}
          <div className="border-t border-dashed border-line px-5 pb-5 pt-4">
            <div className="flex items-center gap-2.5">
              <Tombol type="button" className="flex-1" onClick={salin} disabled={!kode}>
                {tersalin ? (
                  <Check className="h-[18px] w-[18px]" aria-hidden="true" />
                ) : (
                  <Copy className="h-[18px] w-[18px]" aria-hidden="true" />
                )}
                {tersalin ? 'Tersalin' : 'Salin kode'}
              </Tombol>

              {bisaBagikan && (
                <Tombol
                  type="button"
                  variasi="kedua"
                  className="shrink-0 px-4"
                  onClick={bagikan}
                  disabled={!kode}
                >
                  <Share2 className="h-[17px] w-[17px]" aria-hidden="true" />
                  Bagikan
                </Tombol>
              )}
            </div>

            <p aria-live="polite" className="mt-3 min-h-[18px] text-[12px] leading-relaxed text-fg-muted">
              {tersalin ? (
                <span className="text-gold-kuat">Kode referral berhasil disalin.</span>
              ) : (
                'Pendaftar baru memasukkan kode ini pada kolom kode referral.'
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 px-6" aria-labelledby="judul-komisi">
        <h2 id="judul-komisi" className="text-[15px] font-semibold text-fg">
          Struktur komisi
        </h2>
        <p className="mt-1 max-w-[42ch] text-[12px] leading-relaxed text-fg-muted">
          Komisi dihitung dari harga paket investasi yang dibeli anggota, bukan dari profit.
        </p>

        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Persentase komisi untuk setiap tingkat jaringan</caption>
            <thead>
              <tr className="border-b border-line bg-surface-2">
                <th scope="col" className="px-4 py-2.5 text-[11px] font-medium text-fg-muted">
                  Tingkat
                </th>
                <th scope="col" className="px-4 py-2.5 text-right text-[11px] font-medium text-fg-muted">
                  Komisi
                </th>
              </tr>
            </thead>
            <tbody>
              {KOMISI.map((baris) => (
                <tr key={baris.tingkat} className="border-b border-line align-top">
                  <td className="px-4 py-3.5">
                    <p className="text-[13px] font-semibold text-fg">Level {baris.tingkat}</p>
                    <p className="mt-0.5 text-[12px] leading-relaxed text-fg-muted">{baris.keterangan}</p>
                    {baris.contoh && (
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-fg-muted">{baris.contoh}</p>
                    )}
                  </td>
                  <td className="angka whitespace-nowrap px-4 py-3.5 text-right font-display text-[22px] leading-none text-gold-kuat">
                    {baris.persen}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bg-surface-2 px-4 py-3">
            <p className="text-[11.5px] leading-relaxed text-fg-muted">
              Komisi masuk ke saldo Anda pada saat pembelian paket berhasil.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 px-6" aria-labelledby="judul-anggota">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="judul-anggota" className="text-[15px] font-semibold text-fg">
            Struktur jaringan
          </h2>
          {status === 'siap' && (
            <span className="angka text-[12px] text-fg-muted">{totalAnggota} anggota</span>
          )}
        </div>
        <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
          Pilih tingkat untuk melihat anggota beserta pengundangnya.
        </p>

        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
          <div
            className="grid grid-cols-3 divide-x divide-line border-b border-line"
            role="group"
            aria-label="Pilih tingkat jaringan"
          >
            {([1, 2, 3] as Tingkat[]).map((t) => {
              const aktif = pilihan === t;
              const jumlah = daftarPerTingkat[t].length;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setPilihan(t)}
                  aria-pressed={aktif}
                  aria-controls="isi-panel-jaringan"
                  className={`relative flex h-14 flex-col items-center justify-center px-2 text-center transition-colors active:scale-[0.99] ${
                    aktif
                      ? 'bg-surface-2 text-gold-kuat'
                      : 'text-fg-muted hover:bg-surface-2/60 hover:text-fg'
                  }`}
                >
                  {aktif && (
                    <span aria-hidden="true" className="absolute inset-x-4 bottom-0 h-px bg-gold" />
                  )}
                  <span className="text-[12.5px] font-semibold">Level {t}</span>
                  <span className="angka mt-0.5 text-[11px] opacity-80">
                    {status === 'siap' ? `${jumlah} anggota` : '\u00A0'}
                  </span>
                </button>
              );
            })}
          </div>

          {status === 'memuat' && (
            <div id="isi-panel-jaringan" role="status">
              <span className="sr-only">Memuat data anggota jaringan</span>
              <PuncakJaringan nama={namaPengguna} kode={kode} />
              <div className="ml-5 border-l border-line py-1">
                <KerangkaBaris />
                <KerangkaBaris />
              </div>
            </div>
          )}

          {status === 'galat' && (
            <div id="isi-panel-jaringan" className="p-5">
              <p className="text-[14px] font-semibold text-fg">Data jaringan gagal dimuat.</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
                Periksa koneksi Anda, lalu coba lagi.
              </p>
              <Tombol type="button" variasi="kedua" className="mt-4" onClick={muatUlang}>
                Muat ulang
              </Tombol>
            </div>
          )}

          {status === 'siap' && (
            <div id="isi-panel-jaringan">
              <PuncakJaringan nama={namaPengguna} kode={kode} />
              <div className="px-4 pb-4 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[12.5px] font-semibold text-fg">Level {pilihan}</h3>
                  {daftar.length > 0 && (
                    <span className="angka text-[11.5px] text-fg-muted">{daftar.length} anggota</span>
                  )}
                </div>
                <p className="sr-only" aria-live="polite">
                  Menampilkan Level {pilihan} dengan {daftar.length} anggota.
                </p>

                {daftar.length === 0 ? (
                  <div className="mt-3">
                    <p className="text-[13px] font-semibold text-fg">
                      Belum ada anggota pada Level {pilihan}.
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
                      {PESAN_KOSONG[pilihan]}
                    </p>
                  </div>
                ) : (
                  <ol className="ml-1 mt-3 border-l border-line">
                    {daftar.map((orang, idx) => {
                      const nama = orang.username || 'Tanpa nama';
                      return (
                        <li
                          key={`${nama}-${idx}`}
                          className="relative border-b border-line pl-4 last:border-b-0"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1/2 h-px w-3 bg-line"
                          />
                          <div className="flex items-center gap-3 py-3">
                            <span
                              aria-hidden="true"
                              className="angka w-6 shrink-0 font-mono text-[12px] leading-none text-gold-kuat"
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[13.5px] font-semibold text-fg">{nama}</p>
                              <p className="mt-0.5 truncate text-[11.5px] text-fg-muted">
                                {keteranganAnggota(orang, pilihan)}
                              </p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default memo(Jaringan);
