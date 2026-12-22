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
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tb_paket`
--

LOCK TABLES `tb_paket` WRITE;
/*!40000 ALTER TABLE `tb_paket` DISABLE KEYS */;
INSERT INTO `tb_paket` VALUES (1,'DeFi Liquidity Farming','Cpu','Penyediaan likuiditas otomatis pada protokol keuangan terdesentralisasi (DEX).','Program DeFi Liquidity Farming mengalokasikan modal Anda ke dalam liquidity pool di bursa terdesentralisasi global seperti Uniswap dan PancakeSwap. Sebagai imbalannya, Anda akan mendapatkan persentase dari biaya pertukaran (trading fees) yang dilakukan oleh jutaan trader kripto setiap harinya dengan risiko impermanent loss yang sudah dimitigasi oleh sistem pintar kami.',250000,10000,1,'harian','Dana dialokasikan secara otomatis ke smart contract liquidity pool dengan volume trading tertinggi.','Bursa membagikan potongan biaya transaksi (swap fee) kepada pool setiap kali ada trader yang menukar koin.Bursa membagikan potongan biaya transaksi (swap fee) kepada pool setiap kali ada trader yang menukar koin.','Sistem mengklaim komisi tersebut, mengonversinya, dan membagikannya ke saldo Anda setiap hari.','aktif'),(2,'Contoh Paket Mingguan','Activity','Contoh isian untuk tab Mingguan. Silakan ubah di panel admin.','Ini paket contoh untuk mengisi tab Mingguan. Ganti nama, sub judul, angka, dan penjelasan lewat panel admin sebelum dipakai.',300000,12000,7,'mingguan','Langkah pertama paket contoh. Ganti dengan penjelasan cara kerja Anda.','Langkah kedua paket contoh. Ganti dengan penjelasan cara kerja Anda.','Langkah ketiga paket contoh. Ganti dengan penjelasan cara kerja Anda.','aktif'),(3,'Contoh Paket Bulanan','PieChart','Contoh isian untuk tab Bulanan. Silakan ubah di panel admin.','Ini paket contoh untuk mengisi tab Bulanan. Ganti nama, sub judul, angka, dan penjelasan lewat panel admin sebelum dipakai.',500000,20000,30,'bulanan','Langkah pertama paket contoh. Ganti dengan penjelasan cara kerja Anda.','Langkah kedua paket contoh. Ganti dengan penjelasan cara kerja Anda.','Langkah ketiga paket contoh. Ganti dengan penjelasan cara kerja Anda.','aktif'),(4,'Kripto Arbitrase Cepat','Zap','Memanfaatkan selisih harga antar bursa kripto dalam hitungan menit.','Paket harian untuk modal jangka pendek. Sistem memantau selisih harga antar bursa dan mengambil keuntungan kecil berulang kali dalam sehari. Modal kembali bersama profit satu hari setelah pembelian.',500000,22000,1,'harian','Modal ditempatkan ke sistem arbitrase otomatis.','Sistem membeli di bursa murah dan menjual di bursa mahal.','Profit dihitung dan dicairkan bersama modal setelah 1 hari.','aktif'),(5,'Staking ETH Terkunci','Server','Staking Ethereum dengan masa kontrak 7 hari.','Paket mingguan. Modal dikunci selama 7 hari untuk staking. Profit dihitung per hari tetapi baru dicairkan bersama modal setelah kontrak selesai. Tidak bisa ditarik lebih cepat.',700000,25000,7,'mingguan','Modal disetor ke validator staking.','Validator memberi imbalan setiap blok yang divalidasi.','Setelah 7 hari, modal dan total profit dicairkan ke saldo.','aktif'),(6,'Indeks Aset Digital','Shield','Keranjang beberapa aset digital besar dengan masa kontrak 30 hari.','Paket bulanan. Modal disebar ke beberapa aset digital besar. Profit dihitung per hari tetapi baru dicairkan bersama modal setelah 30 hari. Kontrak tidak bisa diakhiri lebih awal.',1000000,30000,30,'bulanan','Modal dibagi ke beberapa aset sesuai bobot indeks.','Nilai indeks dihitung setiap hari.','Setelah 30 hari, modal dan total profit dicairkan ke saldo.','aktif');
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

-- Dump completed on 2026-12-16 22:19:20
