-- Menyimpan catatan metode dan status pembayaran untuk setiap transaksi penyewaan.
-- Setiap transaksi memiliki satu data pembayaran yang dapat diverifikasi oleh pegawai.
CREATE TABLE IF NOT EXISTS `Pembayaran`
    (
        `id_pembayaran` INT NOT NULL AUTO_INCREMENT,
        `id_transaksi` INT NOT NULL UNIQUE,
        `metode_pembayaran` ENUM('tunai', 'transfer', 'qris') CHARACTER SET ascii COLLATE ascii_bin NOT NULL DEFAULT 'tunai',
        `status_pembayaran` ENUM('menunggu', 'lunas') CHARACTER SET ascii COLLATE ascii_bin NOT NULL DEFAULT 'menunggu',
        `tanggal_pembayaran` DATETIME NULL,
        PRIMARY KEY (`id_pembayaran`),
        CONSTRAINT `fk_pembayaran_transaksi`
            FOREIGN KEY (`id_transaksi`) REFERENCES `Transaksi`(`id_transaksi`)
            ON UPDATE CASCADE
            ON DELETE CASCADE
    )
ENGINE=InnoDB DEFAULT CHARSET=ascii COLLATE=ascii_bin;
