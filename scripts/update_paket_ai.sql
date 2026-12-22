UPDATE tb_paket SET
  nama_paket = 'Sinyal Pasar AI Harian',
  sub_judul = 'Sinyal arah pasar dari model AI untuk keputusan jangka pendek.',
  tentang_produk = 'Paket harian yang mengacu pada tren penggunaan model AI untuk membaca data pasar, seperti yang dikembangkan bank besar untuk peramalan pasar. Sistem mengolah data pasar publik, lalu menyusun sinyal arah harga sebagai bahan keputusan. Modal dan profit dicairkan setelah kontrak 1 hari selesai.',
  cara_kerja_1 = 'Data pasar dikumpulkan dan diolah oleh model AI setiap hari.',
  cara_kerja_2 = 'Model menyusun sinyal arah pasar dengan aturan risiko yang sudah ditetapkan.',
  cara_kerja_3 = 'Setelah 1 hari, modal dan profit dicairkan ke saldo Anda.'
WHERE id = 1;

UPDATE tb_paket SET
  nama_paket = 'Otomasi Operasional AI',
  sub_judul = 'AI generatif untuk pekerjaan berulang di operasional keuangan.',
  tentang_produk = 'Paket mingguan yang mengacu pada penerapan AI generatif di bank dan lembaga keuangan untuk pekerjaan berulang, seperti pencocokan data, pemeriksaan selisih transaksi, dan penyusunan laporan. Kontrak berjalan 7 hari dan profit dihitung per hari.',
  cara_kerja_1 = 'Alur kerja operasional dipetakan dan dibagi ke tugas yang bisa dibantu AI.',
  cara_kerja_2 = 'AI generatif mengerjakan tugas berulang, lalu hasilnya diperiksa sebelum dipakai.',
  cara_kerja_3 = 'Setelah 7 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 2;

UPDATE tb_paket SET
  nama_paket = 'Model Investasi AI Bulanan',
  sub_judul = 'Penyusunan model investasi dibantu AI dengan pemeriksaan berkala.',
  tentang_produk = 'Paket bulanan yang mengacu pada pengujian agen AI untuk pekerjaan pemodelan investasi. Agen AI membantu menyusun model dan menghitung skenario, lalu hasilnya diperiksa ulang dengan aturan penilaian yang ditetapkan. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',
  cara_kerja_1 = 'Data keuangan dan asumsi pasar disiapkan sebagai bahan model.',
  cara_kerja_2 = 'Agen AI menyusun model awal, lalu tiap bagian diperiksa terhadap aturan penilaian.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 3;

UPDATE tb_paket SET
  nama_paket = 'Agen Trading AI Harian',
  sub_judul = 'Agen AI memantau peluang trading dan menjalankan strategi terukur.',
  tentang_produk = 'Paket harian yang mengacu pada tren agen AI di pasar modal. Agen AI memantau data harga dan volume, lalu menjalankan strategi trading yang batas risikonya sudah ditetapkan. Modal dan profit dicairkan setelah kontrak 1 hari selesai.',
  cara_kerja_1 = 'Agen AI memantau data harga dan volume pasar sepanjang hari.',
  cara_kerja_2 = 'Saat syarat strategi terpenuhi, agen menjalankan transaksi sesuai batas risiko.',
  cara_kerja_3 = 'Setelah 1 hari, modal dan profit dicairkan ke saldo Anda.'
WHERE id = 4;

UPDATE tb_paket SET
  nama_paket = 'Riset Pasar AI Mingguan',
  sub_judul = 'Agen AI merangkum dan menganalisis data pasar selama 7 hari.',
  tentang_produk = 'Paket mingguan yang mengacu pada kemampuan model AI mengerjakan tugas panjang. Agen AI mengumpulkan berita dan data pasar, lalu menyusun ringkasan analisis secara bertahap selama kontrak berjalan. Profit dihitung per hari dan dicairkan bersama modal setelah 7 hari.',
  cara_kerja_1 = 'Agen AI mengumpulkan data pasar dan berita dari sumber publik.',
  cara_kerja_2 = 'Data diringkas dan dianalisis mengikuti topik yang sudah ditentukan.',
  cara_kerja_3 = 'Setelah 7 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 5;

UPDATE tb_paket SET
  nama_paket = 'Analisis Pasar AI Bulanan',
  sub_judul = 'Pemantauan data pasar jangka panjang dengan model AI.',
  tentang_produk = 'Paket bulanan yang mengacu pada pengembangan model fondasi untuk analisis pasar. Model AI memantau data pasar selama 30 hari dan dipakai sebagai dasar penilaian berkala. Kontrak tidak bisa diakhiri lebih awal, dan profit dicairkan bersama modal setelah 30 hari.',
  cara_kerja_1 = 'Data pasar dimasukkan ke model AI secara berkala setiap hari.',
  cara_kerja_2 = 'Model menilai kondisi pasar dan menyusun laporan pemantauan.',
  cara_kerja_3 = 'Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.'
WHERE id = 6;
