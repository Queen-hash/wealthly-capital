UPDATE tb_paket SET
  nama_paket = 'Sinyal Pasar AI',
  sub_judul = 'Sinyal arah pasar dari model AI untuk keputusan satu hari.',
  tentang_produk = 'Paket harian yang memakai model AI untuk membaca data pasar. Model menyusun sinyal arah harga dari data harga dan volume, lalu hasilnya dipakai sebagai bahan keputusan. Kontrak berjalan 1 hari dan modal kembali bersama profit setelah kontrak selesai.',
  cara_kerja_1 = 'Data harga dan volume pasar dikumpulkan setiap hari.',
  cara_kerja_2 = 'Model AI menyusun sinyal arah pasar dari data tersebut.',
  cara_kerja_3 = 'Setelah 1 hari, modal dan profit dicairkan ke saldo Anda.'
WHERE id = 1;

UPDATE tb_paket SET
  nama_paket = 'Agen Trading AI',
  sub_judul = 'Agen AI memantau peluang trading dengan batas risiko.',
  tentang_produk = 'Paket harian yang menjalankan strategi trading lewat agen AI. Agen memantau harga dan volume, lalu mengambil keputusan sesuai aturan risiko yang sudah ditetapkan. Kontrak berjalan 1 hari dan modal kembali bersama profit setelah kontrak selesai.',
  cara_kerja_1 = 'Agen AI memantau harga dan volume pasar sepanjang hari.',
  cara_kerja_2 = 'Transaksi dijalankan saat syarat strategi terpenuhi.',
  cara_kerja_3 = 'Setelah 1 hari, modal dan profit dicairkan ke saldo Anda.'
WHERE id = 4;

UPDATE tb_paket SET
  nama_paket = 'Otomasi Operasional AI',
  sub_judul = 'AI generatif untuk pekerjaan berulang di operasional keuangan.',
  tentang_produk = 'Paket mingguan yang memakai AI generatif untuk pekerjaan berulang di operasional keuangan, seperti pencocokan data dan penyusunan laporan. Hasil kerja AI diperiksa sebelum dipakai. Kontrak berjalan 7 hari dan profit dihitung per hari.',
  cara_kerja_1 = 'Alur kerja operasional dipetakan ke tugas yang bisa dibantu AI.',
  cara_kerja_2 = 'AI generatif mengerjakan tugas berulang, lalu hasilnya diperiksa.',
  cara_kerja_3 = 'Setelah 7 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 2;

UPDATE tb_paket SET
  nama_paket = 'Riset Pasar AI',
  sub_judul = 'Agen AI merangkum data pasar selama 7 hari.',
  tentang_produk = 'Paket mingguan yang memakai agen AI untuk mengumpulkan dan merangkum data pasar. Agen membaca berita dan data harga dari sumber publik, lalu menyusun ringkasan bertahap. Kontrak berjalan 7 hari dan profit dihitung per hari.',
  cara_kerja_1 = 'Agen AI mengumpulkan berita dan data pasar dari sumber publik.',
  cara_kerja_2 = 'Data diringkas mengikuti topik yang sudah ditentukan.',
  cara_kerja_3 = 'Setelah 7 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 5;

UPDATE tb_paket SET
  nama_paket = 'Pemantauan Pasar AI',
  sub_judul = 'Model AI memantau data pasar setiap hari selama 30 hari.',
  tentang_produk = 'Paket bulanan dengan modal Rp 50.000. Model AI membaca data harga dan volume pasar setiap hari, lalu mencatat perubahan yang perlu diperhatikan. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Model AI membaca data harga dan volume pasar setiap hari.',
  cara_kerja_2 = 'Perubahan yang tercatat dipakai untuk menilai kondisi pasar.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 7;

UPDATE tb_paket SET
  nama_paket = 'Saham Perbankan',
  sub_judul = 'Mengikuti saham bank di bursa domestik.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perbankan di bursa domestik. Harga dan volume saham bank dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham bank dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 8;

UPDATE tb_paket SET
  nama_paket = 'Saham Barang Konsumsi',
  sub_judul = 'Mengikuti saham perusahaan barang konsumsi.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan barang konsumsi. Harga dan volume saham menjadi dasar perhitungan nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham barang konsumsi dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 9;

UPDATE tb_paket SET
  nama_paket = 'Surat Berharga Negara',
  sub_judul = 'Mengikuti harga dan imbal hasil surat berharga negara.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan harga dan imbal hasil surat berharga negara. Data pasar obligasi negara dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan imbal hasil surat berharga negara dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data pasar obligasi negara.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 10;

UPDATE tb_paket SET
  nama_paket = 'Saham Dividen',
  sub_judul = 'Mengikuti saham perusahaan yang membagikan dividen.',
  tentang_produk = 'Paket bulanan yang mengikuti saham perusahaan yang membagikan dividen. Harga saham dan jadwal dividen dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga saham dan jadwal dividen dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan dividen.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 11;

UPDATE tb_paket SET
  nama_paket = 'Saham Energi dan Sumber Daya',
  sub_judul = 'Mengikuti saham perusahaan energi dan sumber daya.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan energi dan sumber daya. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham energi dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 12;

UPDATE tb_paket SET
  nama_paket = 'Reksa Dana Pasar Uang',
  sub_judul = 'Mengikuti nilai aktiva bersih reksa dana pasar uang.',
  tentang_produk = 'Paket bulanan yang mengikuti nilai aktiva bersih reksa dana pasar uang. Nilai aktiva bersih dan suku bunga acuan dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Nilai aktiva bersih reksa dana dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari NAB dan suku bunga acuan.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 13;

UPDATE tb_paket SET
  nama_paket = 'Saham Teknologi',
  sub_judul = 'Mengikuti saham perusahaan teknologi di bursa domestik.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan teknologi di bursa domestik. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham teknologi dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 14;

UPDATE tb_paket SET
  nama_paket = 'Saham Infrastruktur',
  sub_judul = 'Mengikuti saham perusahaan infrastruktur.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan infrastruktur. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham infrastruktur dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 15;

UPDATE tb_paket SET
  nama_paket = 'Model Investasi AI',
  sub_judul = 'Model investasi disusun dengan bantuan AI dan diperiksa berkala.',
  tentang_produk = 'Paket bulanan yang memakai agen AI untuk menyusun model investasi. Agen menghitung beberapa skenario dari data keuangan, lalu hasilnya diperiksa ulang dengan aturan penilaian yang ditetapkan. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Data keuangan dan asumsi pasar disiapkan sebagai bahan model.',
  cara_kerja_2 = 'Agen AI menyusun model awal dan menghitung skenario.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 3;

UPDATE tb_paket SET
  nama_paket = 'Saham Properti dan Konstruksi',
  sub_judul = 'Mengikuti saham perusahaan properti dan konstruksi.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan properti dan konstruksi. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham properti dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 16;

UPDATE tb_paket SET
  nama_paket = 'Obligasi Perusahaan',
  sub_judul = 'Mengikuti harga dan imbal hasil obligasi perusahaan.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan harga dan imbal hasil obligasi perusahaan. Data pasar obligasi korporasi dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan imbal hasil obligasi perusahaan dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data pasar obligasi korporasi.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 17;

UPDATE tb_paket SET
  nama_paket = 'Saham Layanan Kesehatan',
  sub_judul = 'Mengikuti saham perusahaan layanan kesehatan.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan layanan kesehatan. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham kesehatan dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 18;

UPDATE tb_paket SET
  nama_paket = 'Saham Manufaktur',
  sub_judul = 'Mengikuti saham perusahaan manufaktur.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan manufaktur. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham manufaktur dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 19;

UPDATE tb_paket SET
  nama_paket = 'Reksa Dana Pendapatan Tetap',
  sub_judul = 'Mengikuti nilai aktiva bersih reksa dana pendapatan tetap.',
  tentang_produk = 'Paket bulanan yang mengikuti nilai aktiva bersih reksa dana pendapatan tetap. Nilai aktiva bersih dan imbal hasil obligasi dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Nilai aktiva bersih reksa dana dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari NAB dan imbal hasil obligasi.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 20;

UPDATE tb_paket SET
  nama_paket = 'Saham Logistik dan Transportasi',
  sub_judul = 'Mengikuti saham perusahaan logistik dan transportasi.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan logistik dan transportasi. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham logistik dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 21;

UPDATE tb_paket SET
  nama_paket = 'Saham Telekomunikasi',
  sub_judul = 'Mengikuti saham perusahaan telekomunikasi.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan telekomunikasi. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham telekomunikasi dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 22;

UPDATE tb_paket SET
  nama_paket = 'Saham Jasa Keuangan',
  sub_judul = 'Mengikuti saham perusahaan jasa keuangan.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan saham perusahaan jasa keuangan. Harga dan volume saham dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Harga dan volume saham jasa keuangan dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari data harga dan volume tersebut.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 23;

UPDATE tb_paket SET
  nama_paket = 'Indeks Saham Gabungan',
  sub_judul = 'Mengikuti pergerakan indeks saham gabungan bursa domestik.',
  tentang_produk = 'Paket bulanan yang mengikuti pergerakan indeks saham gabungan bursa domestik. Perubahan indeks dan volume transaksi dipakai untuk menghitung nilai paket setiap hari. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Pergerakan indeks saham gabungan dicatat setiap hari.',
  cara_kerja_2 = 'Nilai paket dihitung dari perubahan indeks dan volume transaksi.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 24;

UPDATE tb_paket SET
  nama_paket = 'Analisis Pasar AI',
  sub_judul = 'Model AI menganalisis data pasar selama 30 hari.',
  tentang_produk = 'Paket bulanan yang memakai model AI untuk menganalisis data pasar. Model membaca data harga dan volume setiap hari, lalu menyusun penilaian berkala. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Data harga dan volume pasar dimasukkan ke model AI setiap hari.',
  cara_kerja_2 = 'Model menyusun penilaian kondisi pasar secara berkala.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 6;
