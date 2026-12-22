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
-- Table structure for table `tb_investasi`
--

DROP TABLE IF EXISTS `tb_investasi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tb_investasi` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_user` int(11) NOT NULL,
  `id_produk` int(11) NOT NULL,
  `nama_produk` varchar(100) NOT NULL,
  `nominal` decimal(15,2) NOT NULL,
  `profit_harian` decimal(15,2) NOT NULL,
  `durasi_hari` int(11) NOT NULL,
  `hari_berjalan` int(11) NOT NULL DEFAULT 0,
  `status` enum('active','completed') NOT NULL DEFAULT 'active',
  `tanggal_beli` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tb_investasi`
--

LOCK TABLES `tb_investasi` WRITE;
/*!40000 ALTER TABLE `tb_investasi` DISABLE KEYS */;
INSERT INTO `tb_investasi` VALUES (5,1,1,'DeFi Liquidity Farming',250000.00,10000.00,1,1,'completed','2026-10-02 16:29:13');
/*!40000 ALTER TABLE `tb_investasi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tb_notifikasi`
--

DROP TABLE IF EXISTS `tb_notifikasi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tb_notifikasi` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_user` int(11) NOT NULL,
  `judul` varchar(100) NOT NULL,
  `pesan` text NOT NULL,
  `is_read` int(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tb_notifikasi`
--

LOCK TABLES `tb_notifikasi` WRITE;
/*!40000 ALTER TABLE `tb_notifikasi` DISABLE KEYS */;
INSERT INTO `tb_notifikasi` VALUES (14,1,'Deposit Berhasil','Deposit Anda sebesar Rp 100.000 telah berhasil disetujui dan masuk ke saldo.',1,'2026-09-25 05:51:59'),(15,1,'Investasi Aktif','Pembelian paket AI Trading Arbitrage seharga Rp 50.000 berhasil diaktifkan! Mesin AI mulai bekerja.',1,'2026-09-25 05:54:44'),(16,1,'Penarikan Gagal','Penarikan sebesar Rp 50.000 dibatalkan. Saldo telah dikembalikan ke akun Anda.',1,'2026-09-25 14:12:45'),(17,1,'Deposit Berhasil','Deposit Anda sebesar Rp 50.000 telah berhasil disetujui dan masuk ke saldo.',1,'2026-09-26 05:19:07'),(18,1,'Penarikan Sukses','Penarikan dana sebesar Rp 100.000 telah berhasil ditransfer ke rekening Anda.',1,'2026-09-26 05:20:14'),(19,1,'Deposit Berhasil','Deposit Anda sebesar Rp 500.000 telah berhasil disetujui dan masuk ke saldo.',1,'2026-09-29 09:16:27'),(20,1,'Investasi Aktif','Pembelian paket DeFi Liquidity Farming seharga Rp 250.000 berhasil diaktifkan! Mesin AI mulai bekerja.',1,'2026-09-29 09:17:30'),(21,1,'Investasi Aktif','Pembelian paket DeFi Liquidity Farming seharga Rp 250.000 berhasil diaktifkan! Mesin AI mulai bekerja.',1,'2026-10-02 09:29:13'),(25,1,'Kontrak Selesai & Cair','Kontrak DeFi Liquidity Farming selesai! Modal Rp 250.000 dan Total Profit Rp 10.000 telah masuk ke Saldo Anda.',1,'2026-12-15 03:09:11');
/*!40000 ALTER TABLE `tb_notifikasi` ENABLE KEYS */;
UNLOCK TABLES;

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

--
-- Table structure for table `tb_pengaturan`
--

DROP TABLE IF EXISTS `tb_pengaturan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tb_pengaturan` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nama_pengaturan` varchar(50) NOT NULL,
  `nilai` mediumtext DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_nama_pengaturan` (`nama_pengaturan`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tb_pengaturan`
--

LOCK TABLES `tb_pengaturan` WRITE;
/*!40000 ALTER TABLE `tb_pengaturan` DISABLE KEYS */;
INSERT INTO `tb_pengaturan` VALUES (1,'bank_nama','BCA'),(2,'bank_nomor','1234 5678 90'),(3,'bank_atas_nama','Wealthly Capital'),(4,'qris_gambar',''),(5,'qris_mime','image/png');
/*!40000 ALTER TABLE `tb_pengaturan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tb_transaksi`
--

DROP TABLE IF EXISTS `tb_transaksi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tb_transaksi` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `id_user` int(11) NOT NULL,
  `jenis` varchar(20) NOT NULL,
  `nominal` decimal(15,2) NOT NULL,
  `metode` varchar(50) NOT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'pending',
  `reference_id` varchar(100) NOT NULL,
  `bukti` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `gambar` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tb_transaksi`
--

LOCK TABLES `tb_transaksi` WRITE;
/*!40000 ALTER TABLE `tb_transaksi` DISABLE KEYS */;
INSERT INTO `tb_transaksi` VALUES (1,1,'deposit',100000.00,'qris','success','WLTH-1790315510',NULL,'2026-09-25 05:51:50','WLTH-1790315510.jpg'),(2,1,'investasi',50000.00,'AI Trading Arbitrage','success','INV-1790315684',NULL,'2026-09-25 05:54:44',NULL),(3,1,'withdraw',50000.00,'BCA - 4210680026 a.n Munawardy','failed','WD-1790345559',NULL,'2026-09-25 14:12:39',NULL),(4,1,'deposit',50000.00,'qris','success','WLTH-1790399914',NULL,'2026-09-26 05:18:34','WLTH-1790399914.jpg'),(5,1,'withdraw',100000.00,'BCA - 4210680026 a.n Munawardy','success','WD-1790400003',NULL,'2026-09-26 05:20:03',NULL),(6,1,'deposit',500000.00,'qris','success','WLTH-1790673375',NULL,'2026-09-29 09:16:15','WLTH-1790673375.jpg'),(13,1,'investasi',250000.00,'DeFi Liquidity Farming','success','INV-1790933353',NULL,'2026-10-02 09:29:13',NULL),(14,1,'deposit',10000.00,'Profit DeFi Liquidity Farming (Hari 1)','success','PRF-1790933568315',NULL,'2026-10-02 09:32:48',NULL),(15,1,'deposit',10000.00,'Profit DeFi Liquidity Farming (Hari 2)','success','PRF-1791088094691',NULL,'2026-10-04 04:28:14',NULL),(28,1,'deposit',10000.00,'Total Profit DeFi Liquidity Farming (1 Hari)','success','PRF-1797304151547',NULL,'2026-12-15 03:09:11',NULL),(29,1,'deposit',250000.00,'Pengembalian Modal DeFi Liquidity Farming','success','MDL-1797304151896',NULL,'2026-12-15 03:09:11',NULL),(46,1,'deposit',50000.00,'va','pending','WLTH-1797325683',NULL,'2026-12-15 09:08:03',NULL);
/*!40000 ALTER TABLE `tb_transaksi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tb_user`
--

DROP TABLE IF EXISTS `tb_user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `tb_user` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `extplayer` varchar(50) NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `pin` varchar(255) DEFAULT NULL,
  `nama_lengkap` varchar(30) NOT NULL,
  `email` varchar(35) NOT NULL,
  `no_hp` varchar(20) NOT NULL,
  `level` varchar(20) NOT NULL,
  `refferal` varchar(50) NOT NULL,
  `nama_bank` varchar(50) NOT NULL,
  `nama_rekening` varchar(100) NOT NULL,
  `no_rekening` varchar(50) NOT NULL,
  `ip_address` varchar(50) NOT NULL,
  `saldo` decimal(15,2) NOT NULL DEFAULT 0.00,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=31 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tb_user`
--

LOCK TABLES `tb_user` WRITE;
/*!40000 ALTER TABLE `tb_user` DISABLE KEYS */;
INSERT INTO `tb_user` VALUES (1,'WLT4GG5CS','nrrdyy','$2y$10$GNam7I4Q8LuOVVKYgxj45uuW8NxrSnvPXHHXbfooisV9PvEzRGkhy',NULL,'Munawardy','wincakardi.040105@gmail.com','85236953600','user','','BCA','Munawardy','4210680026','::1',330000.00),(3,'WLTACE9N8','test','$2y$10$oHF36ELYVtgzcOgHRqk/0.0oOmHpzfoLuO8R92cRRpv1KhN1UpA8C',NULL,'test','admin@prime.com','4545545454','user','','BCA','test','123123','192.168.1.10',0.00),(5,'WLTQHVV5V','putrikirana','$2y$10$xxDsL4Zw82ZEZdJNyZ1sI.y7PflaFtAcRDeBW9rdrx2w.pvi/7MrO',NULL,'Munawardy','Ady08@gmail.com','officialldewa@gmail.','user','','BCA','ady','123123','::1',0.00);
/*!40000 ALTER TABLE `tb_user` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'db_wealthly'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-16 22:00:24
