// Satu objek format dipakai ulang supaya tidak dibuat baru di setiap panggilan.
const FORMAT_RUPIAH = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
});

// Format rupiah, contoh: "Rp 150.000".
export function formatRp(angka: number): string {
  return FORMAT_RUPIAH.format(angka).replace(/^Rp\s*/, 'Rp ');
}
