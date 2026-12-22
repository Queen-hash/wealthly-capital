// Satu objek format dipakai ulang supaya tidak dibuat baru di setiap panggilan.
const FORMAT_TANGGAL = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

// Format tanggal kontrak investasi, contoh: "22 Des 2026".
// Mengembalikan string kosong kalau tanggal tidak dikirim API.
export function formatTanggal(nilai?: string | null): string {
  if (!nilai) return '';
  const tanggal = new Date(nilai.replace(' ', 'T'));
  if (Number.isNaN(tanggal.getTime())) return '';
  return FORMAT_TANGGAL.format(tanggal).replace('.', '');
}

// Waktu relatif untuk notifikasi, contoh: "Baru saja", "5 menit lalu", "2 jam lalu".
// Lewat dari tujuh hari memakai format tanggal biasa.
export function waktuRelatif(nilai?: string | null): string {
  if (!nilai) return '';
  const tanggal = new Date(nilai.replace(' ', 'T'));
  if (Number.isNaN(tanggal.getTime())) return '';
  const selisihDetik = Math.floor((Date.now() - tanggal.getTime()) / 1000);
  if (selisihDetik < 60) return 'Baru saja';
  const menit = Math.floor(selisihDetik / 60);
  if (menit < 60) return `${menit} menit lalu`;
  const jam = Math.floor(menit / 60);
  if (jam < 24) return `${jam} jam lalu`;
  const hari = Math.floor(jam / 24);
  if (hari < 7) return `${hari} hari lalu`;
  return formatTanggal(nilai);
}

// Teks kapan uang paket cair ke saldo.
// Harian cair besok. Mingguan dan bulanan terkunci sampai kontrak selesai.
export function teksPencairan(investasi: {
  tipe_durasi?: string;
  tanggal_selesai?: string;
  siap_cair?: boolean;
}): string {
  if (investasi.siap_cair) return 'menunggu pencairan otomatis';
  if ((investasi.tipe_durasi || 'harian') === 'harian') return 'Cair besok ke saldo';
  const tanggal = formatTanggal(investasi.tanggal_selesai);
  return tanggal ? `Terkunci sampai ${tanggal}` : 'Terkunci sampai kontrak selesai';
}
