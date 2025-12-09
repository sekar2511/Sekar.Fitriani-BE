-- CreateTable
CREATE TABLE `Pesan` (
    `id_pesan` INTEGER NOT NULL AUTO_INCREMENT,
    `name_pesan` VARCHAR(100) NOT NULL,
    `email_pesan` VARCHAR(255) NOT NULL,
    `pesan_isi` VARCHAR(191) NOT NULL,
    `layanan_pesan` VARCHAR(255) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id_pesan`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
