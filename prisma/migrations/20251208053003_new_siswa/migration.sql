/*
  Warnings:

  - You are about to drop the `pesan` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `pesan`;

-- CreateTable
CREATE TABLE `siswa` (
    `kode` INTEGER NOT NULL AUTO_INCREMENT,
    `name_siswa` VARCHAR(100) NOT NULL,
    `alamat_siswa` VARCHAR(255) NOT NULL,
    `tanggal_siswa` DATETIME(3) NOT NULL,
    `jurusan_siswa` VARCHAR(255) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
