import type { NextConfig } from "next";

// Header keamanan. Tidak mengubah tampilan, hanya respons HTTP.
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Next.js butuh script inline; Turbopack di mode dev butuh eval.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      // 192.168.1.6: alamat PC ini di jaringan lokal, dipakai saat diuji dari ponsel.
      "connect-src 'self' http://localhost http://localhost:3000 http://127.0.0.1:3000 ws://localhost:3000 ws://127.0.0.1:3000 http://192.168.1.6 http://192.168.1.6:3000 ws://192.168.1.6:3000",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Hanya untuk dev: izinkan ponsel/PC lain di jaringan lokal memakai HMR.
  // Hapus lagi sebelum rilis (tugas E1 di roadmap-frontend.md).
  allowedDevOrigins: ["192.168.1.6"],
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
