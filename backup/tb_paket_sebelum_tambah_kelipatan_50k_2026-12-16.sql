-- MariaDB dump 10.19  Distrib 10.4.32-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: db_wealthly
-- ------------------------------------------------------
-- Server version	10.4.32-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `tb_paket`
--

DROP TABLE IF EXISTS `tb_paket`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tb_paket` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nama_paket` varchar(100) NOT NULL,
  `ikon` varchar(50) DEFAULT 'Cpu',
  `sub_judul` varchar(255) DEFAULT NULL,
  `tentang_produk` text DEFAULT NULL,
  `harga` bigint(20) NOT NULL,
  `profit_harian` bigint(20) DEFAULT NULL COMMENT 'Nominal profit harian dalam Rupiah',
  `durasi_hari` int(11) NOT NULL COMMENT 'Lama kontrak dalam hari',
  `tipe_durasi` enum('harian','mingguan','bulanan') NOT NULL DEFAULT 'harian',
  `cara_kerja_1` varchar(255) DEFAULT NULL,
  `cara_kerja_2` varchar(255) DEFAULT NULL,
  `cara_kerja_3` varchar(255) DEFAULT NULL,
  `status` enum('aktif','nonaktif') NOT NULL DEFAULT 'aktif',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tb_paket`
--

LOCK TABLES `tb_paket` WRITE;
/*!40000 ALTER TABLE `tb_paket` DISABLE KEYS */;
INSERT INTO `tb_paket` VALUES (1,'Sinyal Pasar AI Harian','Cpu','Sinyal arah pasar dari model AI untuk keputusan jangka pendek.','Paket harian yang mengacu pada tren penggunaan model AI untuk membaca data pasar, seperti yang dikembangkan bank besar untuk peramalan pasar. Sistem mengolah data pasar publik, lalu menyusun sinyal arah harga sebagai bahan keputusan. Modal dan profit dicairkan setelah kontrak 1 hari selesai.',250000,10000,1,'harian','Data pasar dikumpulkan dan diolah oleh model AI setiap hari.','Model menyusun sinyal arah pasar dengan aturan risiko yang sudah ditetapkan.','Setelah 1 hari, modal dan profit dicairkan ke saldo Anda.','aktif'),(2,'Otomasi Operasional AI','Activity','AI generatif untuk pekerjaan berulang di operasional keuangan.','Paket mingguan yang mengacu pada penerapan AI generatif di bank dan lembaga keuangan untuk pekerjaan berulang, seperti pencocokan data, pemeriksaan selisih transaksi, dan penyusunan laporan. Kontrak berjalan 7 hari dan profit dihitung per hari.',300000,12000,7,'mingguan','Alur kerja operasional dipetakan dan dibagi ke tugas yang bisa dibantu AI.','AI generatif mengerjakan tugas berulang, lalu hasilnya diperiksa sebelum dipakai.','Setelah 7 hari, modal dan total profit dicairkan ke saldo Anda.','aktif'),(3,'Model Investasi AI Bulanan','PieChart','Penyusunan model investasi dibantu AI dengan pemeriksaan berkala.','Paket bulanan yang mengacu pada pengujian agen AI untuk pekerjaan pemodelan investasi. Agen AI membantu menyusun model dan menghitung skenario, lalu hasilnya diperiksa ulang dengan aturan penilaian yang ditetapkan. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',500000,20000,30,'bulanan','Data keuangan dan asumsi pasar disiapkan sebagai bahan model.','Agen AI menyusun model awal, lalu tiap bagian diperiksa terhadap aturan penilaian.','Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.','aktif'),(4,'Agen Trading AI Harian','Zap','Agen AI memantau peluang trading dan menjalankan strategi terukur.','Paket harian yang mengacu pada tren agen AI di pasar modal. Agen AI memantau data harga dan volume, lalu menjalankan strategi trading yang batas risikonya sudah ditetapkan. Modal dan profit dicairkan setelah kontrak 1 hari selesai.',500000,22000,1,'harian','Agen AI memantau data harga dan volume pasar sepanjang hari.','Saat syarat strategi terpenuhi, agen menjalankan transaksi sesuai batas risiko.','Setelah 1 hari, modal dan profit dicairkan ke saldo Anda.','aktif'),(5,'Riset Pasar AI Mingguan','Server','Agen AI merangkum dan menganalisis data pasar selama 7 hari.','Paket mingguan yang mengacu pada kemampuan model AI mengerjakan tugas panjang. Agen AI mengumpulkan berita dan data pasar, lalu menyusun ringkasan analisis secara bertahap selama kontrak berjalan. Profit dihitung per hari dan dicairkan bersama modal setelah 7 hari.',700000,25000,7,'mingguan','Agen AI mengumpulkan data pasar dan berita dari sumber publik.','Data diringkas dan dianalisis mengikuti topik yang sudah ditentukan.','Setelah 7 hari, modal dan total profit dicairkan ke saldo Anda.','aktif'),(6,'Analisis Pasar AI Bulanan','Shield','Pemantauan data pasar jangka panjang dengan model AI.','Paket bulanan yang mengacu pada pengembangan model fondasi untuk analisis pasar. Model AI memantau data pasar selama 30 hari dan dipakai sebagai dasar penilaian berkala. Kontrak tidak bisa diakhiri lebih awal, dan profit dicairkan bersama modal setelah 30 hari.',1000000,30000,30,'bulanan','Data pasar dimasukkan ke model AI secara berkala setiap hari.','Model menilai kondisi pasar dan menyusun laporan pemantauan.','Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.','aktif'),(7,'Pemantauan Pasar AI','Activity','Model AI memantau data pasar setiap hari selama 30 hari.','Paket bulanan dengan modal Rp 50.000. Model AI membaca data harga dan volume pasar setiap hari, lalu mencatat perubahan yang perlu diperhatikan. Kontrak berjalan 30 hari dan profit dicairkan bersama modal setelah kontrak selesai.',50000,2000,30,'bulanan','Model AI membaca data harga dan volume pasar setiap hari.','Perubahan yang tercatat dipakai untuk menilai kondisi pasar.','Setelah 30 hari, modal dan total profit dicairkan ke saldo Anda.','aktif');
/*!40000 ALTER TABLE `tb_paket` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-16 22:47:56
