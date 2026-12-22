'use client';
import React, { memo, useState } from 'react';
import Ikon from '../components/ui/Ikon';
import { KolomIsian, PilihOpsi } from '../components/ui/KolomIsian';
import Tombol from '../components/ui/Tombol';
import { apiFetch } from '../lib/apiClient';

interface DataPengguna {
  id?: string | number;
  auth_token?: string;
  nama_bank?: string;
  no_rekening?: string;
  nama_rekening?: string;
}

interface RekeningBankProps {
  userData: DataPengguna | null;
  asal: 'profile' | 'withdraw';
  onKembali: () => void;
  onPesan: (pesan: string | null) => void;
  onTersimpan: () => void;
}

function RekeningBank({
  userData,
  asal,
  onKembali,
  onPesan,
  onTersimpan,
}: RekeningBankProps) {
  const [sedangUbah, setSedangUbah] = useState(false);
  const [menyimpan, setMenyimpan] = useState(false);
  const [form, setForm] = useState({ nama_bank: '', no_rekening: '', nama_rekening: '' });

  const punyaRekening = Boolean(userData?.nama_bank || userData?.no_rekening || userData?.nama_rekening);

  const simpan = async () => {
    if (!userData?.id || menyimpan) return;
    if (!form.nama_bank || !form.no_rekening || !form.nama_rekening) {
      onPesan('Semua kolom wajib diisi.');
      return;
    }
    setMenyimpan(true);
    try {
      const data = await apiFetch('/update_bank.php', {
        token: String(userData?.auth_token || ''),
        body: {
          id_user: userData.id,
          auth_token: userData.auth_token,
          ...form,
        },
      });
      if (data?.status === 'success') {
        onPesan(data.pesan);
        onTersimpan();
        setSedangUbah(false);
      } else {
        onPesan(data?.pesan || 'Rekening gagal disimpan.');
      }
    } catch {
      onPesan('Tidak dapat terhubung ke server.');
    } finally {
      setMenyimpan(false);
    }
  };

  return (
    <div className="px-6 mt-2">
      <div className="mb-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (sedangUbah) setSedangUbah(false);
            else onKembali();
          }}
          aria-label={
            sedangUbah
              ? 'Batal mengubah rekening'
              : asal === 'withdraw'
                ? 'Kembali ke Tarik Dana'
                : 'Kembali ke Profil'
          }
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-fg transition-colors hover:border-gold/45 hover:bg-surface-2 active:bg-surface-2"
        >
          <Ikon nama="arrow-left" className="h-5 w-5" />
        </button>
        <h1 className="font-display text-[26px] leading-tight text-fg">
          {sedangUbah ? 'Ubah Rekening' : 'Rekening Bank'}
        </h1>
      </div>

      <p className="mb-4 max-w-[38ch] text-[12.5px] leading-relaxed text-fg-muted">
        Rekening untuk penarikan dana.
      </p>

      {sedangUbah ? (
        <div className="space-y-4 rounded-2xl border border-line bg-surface p-5">
          <PilihOpsi
            label="Bank atau e-wallet"
            value={form.nama_bank}
            onChange={(e) => setForm({ ...form, nama_bank: e.target.value })}
          >
            <option value="" disabled>Pilih bank atau e-wallet</option>
            <option value="BCA">Bank BCA</option>
            <option value="BNI">Bank BNI</option>
            <option value="MANDIRI">Bank Mandiri</option>
            <option value="BRI">Bank BRI</option>
            <option value="DANA">DANA</option>
            <option value="GOPAY">GoPay</option>
            <option value="OVO">OVO</option>
          </PilihOpsi>

          <KolomIsian
            label="Nomor rekening atau nomor HP"
            type="text"
            inputMode="numeric"
            placeholder="Nomor rekening atau nomor HP"
            value={form.no_rekening}
            onChange={(e) => setForm({ ...form, no_rekening: e.target.value })}
          />

          <KolomIsian
            label="Nama sesuai rekening"
            type="text"
            placeholder="Nama sesuai rekening"
            value={form.nama_rekening}
            onChange={(e) => setForm({ ...form, nama_rekening: e.target.value })}
          />

          <Tombol type="button" penuh memuat={menyimpan} className="mt-2" onClick={simpan}>
            Simpan rekening
          </Tombol>
        </div>
      ) : (
        <>
          {punyaRekening ? (
            <section
              aria-label="Rekening terdaftar"
              className="latar-dalam rounded-2xl border border-line bg-surface p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold-kuat/35 bg-gold-kuat/10 text-gold-kuat">
                    <Ikon nama="bank" className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11.5px] text-fg-muted">Bank atau e-wallet</span>
                    <span className="block truncate text-[16px] font-semibold text-fg">
                      {userData?.nama_bank || '-'}
                    </span>
                  </span>
                </div>
                <span className="shrink-0 rounded-md border border-gold-kuat/30 bg-gold-kuat/10 px-2 py-1 text-[11px] font-semibold text-gold-kuat">
                  Utama
                </span>
              </div>

              <dl className="mt-5 border-t border-line pt-4">
                <div>
                  <dt className="text-[11.5px] text-fg-muted">Nomor rekening</dt>
                  <dd className="angka mt-0.5 truncate text-[18px] font-semibold tracking-wide text-fg">
                    {userData?.no_rekening || '-'}
                  </dd>
                </div>
                <div className="mt-3">
                  <dt className="text-[11.5px] text-fg-muted">Nama pemilik</dt>
                  <dd className="mt-0.5 truncate text-[13.5px] text-fg">
                    a.n. {userData?.nama_rekening || '-'}
                  </dd>
                </div>
              </dl>
            </section>
          ) : (
            <div className="rounded-2xl border border-dashed border-line-strong bg-surface px-5 py-7 text-center">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface-2 text-gold-kuat">
                <Ikon nama="bank" className="h-6 w-6" />
              </span>
              <p className="mt-3 text-[14px] font-medium text-fg">Rekening bank belum disetel.</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-fg-muted">
                Tambahkan rekening untuk menerima penarikan dana.
              </p>
            </div>
          )}

          <Tombol
            type="button"
            variasi="kedua"
            penuh
            className="mt-4"
            onClick={() => {
              setForm({
                nama_bank: userData?.nama_bank || '',
                no_rekening: userData?.no_rekening || '',
                nama_rekening: userData?.nama_rekening || '',
              });
              setSedangUbah(true);
            }}
          >
            <Ikon nama="pencil-simple" className="h-5 w-5" />
            {punyaRekening ? 'Ubah data rekening' : 'Tambahkan rekening'}
          </Tombol>
        </>
      )}
    </div>
  );
}

export default memo(RekeningBank);
