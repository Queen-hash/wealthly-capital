/* eslint-disable @typescript-eslint/no-explicit-any */
import { API_BASE_URL } from '@/app/apiConfig';

// Satu tempat untuk semua permintaan ke API.
// Tugasnya: kirim token, tangani 401, dan kembalikan isi JSON.

export const KUNCI_SESI = 'user_wealthly';

export class ApiError extends Error {
  status: number;

  constructor(pesan: string, status: number) {
    super(pesan);
    this.name = 'ApiError';
    this.status = status;
  }
}

export function bacaToken(): string {
  if (typeof window === 'undefined') return '';
  try {
    return JSON.parse(localStorage.getItem(KUNCI_SESI) || '{}').auth_token || '';
  } catch {
    return '';
  }
}

export function akhiriSesi(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KUNCI_SESI);
  if (window.location.pathname !== '/login') {
    window.location.replace('/login');
  }
}

// Gabung alamat dasar dengan path dan jaga selalu satu garis miring.
// API_BASE_URL sudah tanpa garis miring di ujung, path boleh diawali '/' atau tidak.
export function gabungUrl(path: string): string {
  const bersih = String(path || '').trim().replace(/^\/+/, '');
  return `${API_BASE_URL}/${bersih}`;
}

type OpsiApi = {
  method?: 'GET' | 'POST';
  // Objek dikirim sebagai JSON. FormData dikirim apa adanya.
  body?: unknown;
  token?: string;
  // false untuk endpoint publik seperti get_katalog.php dan login.
  auth?: boolean;
  headers?: Record<string, string>;
  // Sinyal untuk membatalkan permintaan yang sudah tidak dipakai.
  signal?: AbortSignal;
};

export async function apiFetch(path: string, opsi: OpsiApi = {}): Promise<any> {
  const { method = 'POST', body, auth = true, headers = {}, signal } = opsi;
  const token = opsi.token ?? bacaToken();
  const pakaiFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  // Cookie tidak dipakai: sesi dibawa lewat header X-Auth-Token, jadi
  // credentials dibiarkan bawaan ('same-origin') dan mode bawaan ('cors').
  let res: Response;
  try {
    res = await fetch(gabungUrl(path), {
      method,
      headers: {
        ...(body !== undefined && !pakaiFormData ? { 'Content-Type': 'application/json' } : {}),
        ...(auth && token ? { 'X-Auth-Token': token } : {}),
        ...headers,
      },
      body: body === undefined ? undefined : pakaiFormData ? (body as FormData) : JSON.stringify(body),
      signal,
    });
  } catch (err) {
    // Permintaan yang dibatalkan pemanggil bukan galat jaringan.
    if ((err as { name?: string })?.name === 'AbortError') throw err;
    // Server mati atau jaringan putus. Pesan bawaan browser tidak membantu pengguna.
    throw new ApiError(
      `Tidak bisa menghubungi server API di ${API_BASE_URL}. Periksa koneksi dan pastikan server hidup.`,
      0,
    );
  }

  let data: any = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  // Token tidak sah atau sudah dicabut: sesi berakhir, kembali ke halaman login.
  if (res.status === 401) {
    akhiriSesi();
    throw new ApiError(data?.pesan || 'Sesi Anda sudah berakhir. Silakan login kembali.', 401);
  }

  return data;
}
