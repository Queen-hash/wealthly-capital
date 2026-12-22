import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Huruf judul. Serif tipis memberi kesan laporan keuangan, bukan aplikasi biasa.
const hurufJudul = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Wealthly Capital",
  description: "Aplikasi investasi Wealthly Capital. Kelola deposit, paket investasi, dan penarikan dana.",
};

export const viewport: Viewport = {
  themeColor: "#070c16",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${hurufJudul.variable} h-full antialiased`}
    >
      <head>
        {/* Jalankan sebelum tampilan pertama supaya pengguna tema terang tidak melihat kilatan gelap. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("tema_wealthly")==="terang"){document.documentElement.classList.add("tema-terang")}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
