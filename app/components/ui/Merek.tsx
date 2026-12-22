import Image from 'next/image';

// Lambang dan nama merek. Dipakai di layar masuk, daftar, dan kepala halaman.
// Logo putih untuk tema gelap dan logo navy untuk tema terang; CSS memilih sesuai kelas tema di <html>.
export default function Merek({ kecil = false }: { kecil?: boolean }) {
  const sisi = kecil ? 42 : 52;

  return (
    <div className="flex items-center gap-2">
      {/* Nama merek ada sebagai teks di sebelahnya, jadi gambar ini dekoratif. */}
      <Image
        src="/dark_logo.png"
        alt=""
        width={sisi}
        height={sisi}
        priority
        className="logo-untuk-gelap shrink-0 select-none"
      />
      <Image
        src="/light_logo.png"
        alt=""
        width={sisi}
        height={sisi}
        priority
        className="logo-untuk-terang shrink-0 select-none"
      />

      <div className="leading-none">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-fg">Wealthly</p>
        <p className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.2em] text-gold">Capital</p>
      </div>
    </div>
  );
}
