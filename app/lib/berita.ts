export interface Berita {
  id: string;
  kategori: string;
  tanggal: string;
  judul: string;
  ringkasan: string;
  isi: string[];
}

// Ringkasan berita perkembangan AI dan penerapannya di pasar modal.
// Ditulis ulang dalam bahasa sendiri tanpa tautan sumber.
export const DAFTAR_BERITA: Berita[] = [
  {
    id: 'jpmorgan-ai-market-lab',
    kategori: 'AI dan Pasar Modal',
    tanggal: '9 Desember 2026',
    judul: 'JPMorgan Dirikan Lab AI untuk Model Peramalan Pasar',
    ringkasan:
      'JPMorgan Chase membangun model fondasi yang belajar dari data pasar untuk memperkirakan pergerakan harga.',
    isi: [
      'JPMorgan Chase mendirikan AI Market Lab, sebuah unit riset yang mengembangkan model kecerdasan buatan berskala besar untuk membaca data pasar dan memperkirakan arah pergerakan harga. Unit ini dipimpin oleh Xi Chen, seorang profesor dari New York University.',
      'Langkah ini menempatkan bank tersebut bersaing dengan firma proprietary trading yang sudah lebih dulu berinvestasi pada model pembelajaran mesin untuk pasar. Pendekatan model fondasi dipilih karena dinilai mampu menangkap pola dari data dalam jumlah besar yang sulit diolah dengan model khusus.',
      'Bagi investor ritel, arah ini menandakan bahwa bank besar mulai memakai AI bukan hanya untuk efisiensi operasional, tetapi juga sebagai alat analisis pasar inti.',
    ],
  },
  {
    id: 'gen-ai-eksperimen-ke-produksi',
    kategori: 'AI di Industri Keuangan',
    tanggal: '11 Desember 2026',
    judul: 'Bank Besar Beralih dari Uji Coba ke Pemakaian Nyata AI Generatif',
    ringkasan:
      'Societe Generale, BNP Paribas, Bank of America, dan Nasdaq mulai memakai AI generatif di operasional harian.',
    isi: [
      'Dalam diskusi industri di FIA, sejumlah bank besar melaporkan bahwa AI generatif kini dipakai di produksi, bukan lagi sekadar eksperimen. Societe Generale memakainya untuk mempercepat pengembangan perangkat lunak dan menyelidiki selisih transaksi (trade break). BNP Paribas memakainya untuk mencocokkan informasi terstruktur dan tidak terstruktur, sedangkan Bank of America mengubah alur kerja berbasis email menjadi data terstruktur.',
      'Nasdaq sedang mengembangkan agen AI yang membantu staf back-office menentukan urutan tugas yang harus dikerjakan lebih dulu. Societe Generale bahkan memakai AI untuk menulis kode konversi pesan FIX, lalu hasil akhirnya menjadi kode biasa yang dimiliki bank, dengan model bahasa tidak lagi berada di jalur kritis.',
      'Pesannya jelas: nilai AI di industri keuangan muncul saat dipakai pada proses yang terukur dan tetap diawasi manusia, bukan saat menggantikan keputusan sepenuhnya.',
    ],
  },
  {
    id: 'openai-gpt-6-3-astra',
    kategori: 'Pengembangan AI',
    tanggal: '11 Desember 2026',
    judul: 'OpenAI Rilis GPT-6.3 Astra, Model yang Bekerja untuk Tugas Panjang',
    ringkasan:
      'Model baru ini dapat mengerjakan satu permintaan selama lebih dari sehari, sejalan dengan tren agen AI.',
    isi: [
      'OpenAI merilis GPT-6.3 Astra, model yang menurut perusahaan mampu bekerja pada satu permintaan selama lebih dari satu hari. Kemampuan ini mengarahkan produk AI dari tanya jawab singkat menuju agen yang menyelesaikan tugas bertahap.',
      'Rilis tersebut terjadi sepekan setelah OpenAI memasukkan agen Dots ke paket ChatGPT Plus. Pada periode yang sama, Anthropic dan Google juga membuka agen kerja mereka ke lebih banyak pelanggan.',
      'Untuk pengguna, kemampuan tugas panjang berarti AI dapat dipakai untuk riset, penyusunan model, dan pemeriksaan data dalam beberapa langkah. Pengawasan tetap diperlukan karena kesalahan pada tugas panjang dapat menumpuk.',
    ],
  },
  {
    id: 'atlas-finance-aa',
    kategori: 'AI dan Analisis Investasi',
    tanggal: '14 Desember 2026',
    judul: 'Uji Baru Mengukur Kemampuan Agen AI Membuat Model Investasi',
    ringkasan:
      'Benchmark ATLAS-Finance-AA menunjukkan semua agen AI masih gagal di sebagian besar tugas pemodelan investasi.',
    isi: [
      'Artificial Analysis bersama Handshake AI meluncurkan ATLAS-Finance-AA, uji yang menilai kemampuan agen AI mengerjakan tugas pemodelan ala investment banking. Ada 100 tugas yang ditulis praktisi berpengalaman, separuhnya publik dan separuhnya dirahasiakan.',
      'Hasilnya, GPT-6.3 Astra memimpin dengan tingkat lulus 29,3 persen. Claude Fable 5.2 menyusul dengan 24,7 persen, Claude Opus 5.5 sebesar 24,0 persen, dan Gemini 4 Neon 23,3 persen.',
      'Artinya, agen AI sudah mampu memberi kontribusi pada pekerjaan analisis, tetapi belum bisa diandalkan untuk mengambil alih pemeriksaan akhir. Penilaian manusia atas asumsi dan angka tetap menjadi bagian penting.',
    ],
  },
];
