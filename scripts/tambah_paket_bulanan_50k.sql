INSERT INTO tb_paket
  (nama_paket, ikon, sub_judul, tentang_produk, harga, profit_harian, durasi_hari, tipe_durasi, cara_kerja_1, cara_kerja_2, cara_kerja_3, status)
VALUES
  (
    'Pemantauan Pasar AI',
    'Activity',
    'Model AI memantau data pasar setiap hari selama 30 hari.',
    'Paket bulanan dengan modal Rp 50.000. Model AI membaca data harga dan volume pasar setiap hari, lalu mencatat perubahan yang perlu diperhatikan. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
    50000,
    2000,
    30,
    'bulanan',
    'Model AI membaca data harga dan volume pasar setiap hari.',
    'Perubahan yang tercatat dipakai untuk menilai kondisi pasar.',
    'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.',
    'aktif'
  );
