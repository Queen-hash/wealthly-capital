// Alamat dasar API. Semua garis miring di ujung dibuang supaya
// penggabungan dengan path tidak pernah menghasilkan dua garis miring.
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL?.trim() || 'http://localhost/api_wealthly'
).replace(/\/+$/, '');
