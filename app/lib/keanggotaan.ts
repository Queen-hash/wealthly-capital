// Aturan level keanggotaan Wealthly Capital.
// Level dihitung dari total nilai paket investasi yang sudah dibeli dan jumlah anggota yang diajak langsung.

export type NamaLevel = 'Bronze' | 'Silver' | 'Gold' | 'Premium';

export interface DataLevel {
  nama: NamaLevel;
  syaratInvestasi: number;
  syaratReferral: number;
  ringkasan: string;
  benefit: string[];
}

export const DAFTAR_LEVEL: DataLevel[] = [
  {
    nama: 'Bronze',
    syaratInvestasi: 100_000,
    syaratReferral: 0,
    ringkasan: 'Level awal untuk setiap anggota baru.',
    benefit: [
      'Akses seluruh paket investasi di katalog.',
      'Komisi referral dari jaringan hingga tiga tingkat.',
      'Riwayat transaksi dan pengajuan penarikan dana.',
    ],
  },
  {
    nama: 'Silver',
    syaratInvestasi: 500_000,
    syaratReferral: 2,
    ringkasan: 'Terbuka setelah total investasi dan anggota yang diajak memenuhi syarat.',
    benefit: [
      'Semua benefit Bronze.',
      'Pendampingan prioritas melalui layanan pelanggan.',
      'Informasi produk dan program baru lebih awal.',
    ],
  },
  {
    nama: 'Gold',
    syaratInvestasi: 1_000_000,
    syaratReferral: 5,
    ringkasan: 'Untuk anggota aktif dengan jaringan yang terus bertambah.',
    benefit: [
      'Semua benefit Silver.',
      'Prioritas proses penarikan dana.',
      'Undangan program anggota dan kelas edukasi investasi.',
    ],
  },
  {
    nama: 'Premium',
    syaratInvestasi: 5_000_000,
    syaratReferral: 10,
    ringkasan: 'Level tertinggi dengan layanan paling lengkap.',
    benefit: [
      'Semua benefit Gold.',
      'Manajer akun khusus untuk konsultasi.',
      'Undangan program mitra dan acara eksklusif.',
    ],
  },
];

export interface ProgresSyarat {
  sekarang: number;
  target: number;
  persen: number;
  tercapai: boolean;
}

export interface StatusKeanggotaan {
  indeks: number;
  level: DataLevel;
  berikutnya: DataLevel | null;
  totalInvestasi: number;
  jumlahReferral: number;
  progresInvestasi: ProgresSyarat | null;
  progresReferral: ProgresSyarat | null;
}

function hitungProgres(sekarang: number, target: number): ProgresSyarat {
  const tercapai = sekarang >= target;
  const persen = target <= 0 ? 100 : Math.min(100, Math.floor((sekarang / target) * 100));
  return { sekarang, target, persen, tercapai };
}

// Angka dari API bisa berupa teks, jadi diubah dulu ke angka yang aman.
function keAngka(nilai: unknown): number {
  const angka = Number(nilai);
  return Number.isFinite(angka) && angka > 0 ? angka : 0;
}

export function hitungKeanggotaan(totalInvestasi: unknown, jumlahReferral: unknown): StatusKeanggotaan {
  const investasi = keAngka(totalInvestasi);
  const referral = Math.floor(keAngka(jumlahReferral));

  let indeks = 0;
  for (let i = 1; i < DAFTAR_LEVEL.length; i++) {
    const syarat = DAFTAR_LEVEL[i];
    if (investasi >= syarat.syaratInvestasi && referral >= syarat.syaratReferral) {
      indeks = i;
    }
  }

  const level = DAFTAR_LEVEL[indeks];
  const berikutnya = DAFTAR_LEVEL[indeks + 1] ?? null;

  return {
    indeks,
    level,
    berikutnya,
    totalInvestasi: investasi,
    jumlahReferral: referral,
    progresInvestasi: berikutnya ? hitungProgres(investasi, berikutnya.syaratInvestasi) : null,
    progresReferral: berikutnya ? hitungProgres(referral, berikutnya.syaratReferral) : null,
  };
}
