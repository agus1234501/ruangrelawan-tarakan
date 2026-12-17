-- RuangRelawan Tarakan | MySQL 5.7.8+
-- Jalankan seluruh skrip di MySQL Workbench.
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS `ruangrelawan_tarakan`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `ruangrelawan_tarakan`;

CREATE TABLE IF NOT EXISTS `org_profile` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(150) NOT NULL,
  `about` TEXT NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(50) DEFAULT NULL,
  `city` VARCHAR(150) NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(50) NOT NULL,
  `role` ENUM('admin', 'volunteer') NOT NULL DEFAULT 'volunteer',
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(50) DEFAULT '',
  `city` VARCHAR(100) NOT NULL DEFAULT 'Kota Tarakan',
  `skills` JSON,
  `availability` VARCHAR(100) DEFAULT '',
  `joined_at` DATE DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_users_role` (`role`),
  INDEX `idx_users_city` (`city`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `organizations` (
  `id` VARCHAR(50) NOT NULL,
  `name` VARCHAR(180) NOT NULL,
  `city` VARCHAR(255) NOT NULL,
  `district` ENUM('Tarakan Barat', 'Tarakan Tengah', 'Tarakan Timur', 'Tarakan Utara') NOT NULL,
  `province` VARCHAR(100) NOT NULL DEFAULT 'Kalimantan Utara',
  `focus` JSON,
  `type` VARCHAR(100) NOT NULL DEFAULT 'Komunitas',
  `activities` INT UNSIGNED NOT NULL DEFAULT 0,
  `volunteers` INT UNSIGNED NOT NULL DEFAULT 0,
  `supporters` INT UNSIGNED NOT NULL DEFAULT 0,
  `hours` INT UNSIGNED NOT NULL DEFAULT 0,
  `summary` TEXT,
  PRIMARY KEY (`id`),
  INDEX `idx_orgs_district` (`district`),
  INDEX `idx_orgs_type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `events` (
  `id` VARCHAR(50) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `category` ENUM('Lingkungan', 'Pendidikan', 'Sosial', 'Kesehatan', 'Lainnya') NOT NULL,
  `date` DATE NOT NULL,
  `time` VARCHAR(20) NOT NULL,
  `location` VARCHAR(255) NOT NULL,
  `map_location` VARCHAR(255) DEFAULT NULL,
  `quota` INT UNSIGNED NOT NULL DEFAULT 10,
  `description` TEXT NOT NULL,
  `skills` VARCHAR(255) DEFAULT '',
  `organizer` VARCHAR(180) NOT NULL,
  `status` ENUM('Dibuka', 'Ditutup', 'Selesai', 'Dibatalkan') NOT NULL DEFAULT 'Dibuka',
  `created_at` DATE DEFAULT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_events_category` (`category`),
  INDEX `idx_events_status` (`status`),
  INDEX `idx_events_date` (`date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `applications` (
  `id` VARCHAR(50) NOT NULL,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `event_id` VARCHAR(50) NOT NULL,
  `user_id` VARCHAR(50) NOT NULL,
  `motivation` TEXT NOT NULL,
  `submitted_at` DATE NOT NULL,
  `status` ENUM('Menunggu Verifikasi', 'Diterima', 'Ditolak', 'Dibatalkan') NOT NULL DEFAULT 'Menunggu Verifikasi',
  `review_note` TEXT,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_app_event_user` (`event_id`, `user_id`),
  CONSTRAINT `fk_app_event` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_app_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `tasks` (
  `id` VARCHAR(50) NOT NULL,
  `event_id` VARCHAR(50) NOT NULL,
  `user_id` VARCHAR(50) NOT NULL,
  `title` VARCHAR(200) NOT NULL,
  `due_date` DATE NOT NULL,
  `status` ENUM('Belum Dimulai', 'Dalam Proses', 'Menunggu Verifikasi Selesai', 'Selesai', 'Menunggu Verifikasi') NOT NULL DEFAULT 'Belum Dimulai',
  `notes` TEXT,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_task_event` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_task_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `attendance` (
  `id` VARCHAR(50) NOT NULL,
  `event_id` VARCHAR(50) NOT NULL,
  `user_id` VARCHAR(50) NOT NULL,
  `date` DATE NOT NULL,
  `status` ENUM('Hadir', 'Tidak Hadir', 'Izin') NOT NULL DEFAULT 'Hadir',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_att_event_user` (`event_id`, `user_id`),
  CONSTRAINT `fk_att_event` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_att_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `contributions` (
  `id` VARCHAR(50) NOT NULL,
  `task_id` VARCHAR(50) DEFAULT NULL,
  `event_id` VARCHAR(50) NOT NULL,
  `user_id` VARCHAR(50) NOT NULL,
  `activity` VARCHAR(255) NOT NULL,
  `date` DATE NOT NULL,
  `hours` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `note` TEXT,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_con_task` FOREIGN KEY (`task_id`) REFERENCES `tasks` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_con_event` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_con_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `certificates` (
  `id` VARCHAR(50) NOT NULL,
  `certificate_code` VARCHAR(100) NOT NULL UNIQUE,
  `event_id` VARCHAR(50) NOT NULL,
  `user_id` VARCHAR(50) NOT NULL,
  `issued_at` DATE NOT NULL,
  `total_hours` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `notes` TEXT,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_cert_event` FOREIGN KEY (`event_id`) REFERENCES `events` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_cert_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Data contoh untuk pengujian lokal. Kata sandi akun contoh disimpan sebagai bcrypt.
-- Kunci yang sudah ada dipertahankan saat skrip dijalankan ulang.
START TRANSACTION;

INSERT INTO `org_profile` (`id`, `name`, `about`, `email`, `phone`, `city`) VALUES
(1, 'RuangRelawan Tarakan',
 'Platform manajemen kegiatan relawan yang berfokus pada isu lingkungan, pendidikan, kesehatan, dan sosial di Kota Tarakan, Kalimantan Utara.',
 'halo@ruangrelawan.test',
 '0800-0000-0000',
 'Kota Tarakan, Kalimantan Utara')
ON DUPLICATE KEY UPDATE `id` = `org_profile`.`id`;

INSERT INTO `users` (`id`, `role`, `name`, `email`, `password`, `phone`, `city`, `skills`, `availability`, `joined_at`) VALUES
('admin-1', 'admin', 'Admin RuangRelawan Tarakan', 'admin@ruangrelawan.test', '$2y$10$qrg3xgJVJKFKCUcO5jlBEObpyHswOgmx7hNgmRLVX0n2jEG9dMc2W', '', 'Kota Tarakan', '[]', '', NULL),
('vol-1', 'volunteer', 'Nadia Putri', 'relawan@ruangrelawan.test', '$2y$10$njNjh9NdvPAdNeu3ev3YlORmEAUciRNpbINKPbXwiWz8lv03L1UnS', '0812-1111-2233', 'Tarakan Timur', '["Dokumentasi","Lingkungan"]', 'Akhir pekan', DATE_SUB(CURDATE(), INTERVAL 30 DAY)),
('vol-2', 'volunteer', 'Bima Pratama', 'bima@example.test', '$2y$10$jh3yEYPnLoR7/602wpReRO2V9l795dolGCpav/axkA.Yl.MQKNR1G', '0813-2222-3344', 'Tarakan Tengah', '["Logistik"]', 'Fleksibel', DATE_SUB(CURDATE(), INTERVAL 25 DAY)),
('vol-3', 'volunteer', 'Citra Ananda', 'citra@example.test', '$2y$10$mW4GI5l57lVL/8fBImEezeViQa2ZwsQy4I9MDUeACwhkozHFwFoYW', '0814-3333-4455', 'Tarakan Utara', '["Pendidikan"]', 'Akhir pekan', DATE_SUB(CURDATE(), INTERVAL 18 DAY))
ON DUPLICATE KEY UPDATE `id` = `users`.`id`;

INSERT INTO `organizations` (`id`, `name`, `city`, `district`, `province`, `focus`, `type`, `activities`, `volunteers`, `supporters`, `hours`, `summary`) VALUES
('org-1', 'Komunitas Pesisir Tarakan (Contoh)', 'Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan', 'Tarakan Timur', 'Kalimantan Utara', '["Lingkungan","Pengembangan Masyarakat"]', 'Komunitas', 18, 210, 217, 632, 'Data contoh komunitas yang berfokus pada kebersihan pesisir, edukasi pemilahan sampah, dan gotong royong warga.'),
('org-2', 'Rumah Baca Bahari Tarakan (Contoh)', 'Selumit Pantai, Kecamatan Tarakan Tengah, Kota Tarakan', 'Tarakan Tengah', 'Kalimantan Utara', '["Pendidikan","Pengembangan Orang Muda"]', 'Komunitas', 12, 86, 102, 284, 'Data contoh komunitas pendidikan yang mengadakan pendampingan literasi dan kegiatan belajar akhir pekan.'),
('org-3', 'Sahabat Sehat Tarakan (Contoh)', 'Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan', 'Tarakan Timur', 'Kalimantan Utara', '["Kesehatan","Pengembangan Masyarakat"]', 'Kelompok Relawan', 9, 74, 118, 196, 'Data contoh komunitas pendukung kegiatan edukasi kesehatan keluarga dan dukungan logistik bersama tenaga kesehatan.'),
('org-4', 'Gerakan Berbagi Tarakan (Contoh)', 'Juata Laut, Kecamatan Tarakan Utara, Kota Tarakan', 'Tarakan Utara', 'Kalimantan Utara', '["Sosial","Pendidikan"]', 'Komunitas', 16, 132, 98, 264, 'Data contoh komunitas yang berfokus pada distribusi bantuan sosial dan dukungan kegiatan masyarakat.'),
('org-5', 'Warga Peduli Tarakan (Contoh)', 'Sebengkok, Kecamatan Tarakan Tengah, Kota Tarakan', 'Tarakan Tengah', 'Kalimantan Utara', '["Lingkungan","Pengembangan Masyarakat"]', 'Kelompok Warga', 7, 58, 65, 142, 'Data contoh komunitas warga untuk kerja bakti lingkungan dan edukasi pencegahan genangan.')
ON DUPLICATE KEY UPDATE `id` = `organizations`.`id`;

INSERT INTO `events` (`id`, `title`, `category`, `date`, `time`, `location`, `map_location`, `quota`, `description`, `skills`, `organizer`, `status`, `created_at`) VALUES
('evt-1', 'Aksi Bersih Pesisir Pantai Amal', 'Lingkungan', DATE_ADD(CURDATE(), INTERVAL 5 DAY), '07:30', 'Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan', NULL, 25, 'Aksi gotong royong membersihkan area pesisir, memilah sampah anorganik, dan mengajak warga menjaga kebersihan pantai. Kegiatan dilakukan di area aman dan tidak mencakup penanganan limbah berbahaya.', 'Peduli lingkungan, kerja tim, dokumentasi', 'Komunitas Pesisir Tarakan (Contoh)', 'Dibuka', DATE_SUB(CURDATE(), INTERVAL 8 DAY)),
('evt-2', 'Kelas Literasi Akhir Pekan', 'Pendidikan', DATE_ADD(CURDATE(), INTERVAL 9 DAY), '09:00', 'Selumit Pantai, Kecamatan Tarakan Tengah, Kota Tarakan', NULL, 15, 'Pendampingan membaca, berhitung dasar, dan aktivitas kreatif bagi anak-anak. Relawan mendampingi kegiatan belajar dan tidak menggantikan peran guru atau tenaga pendidik.', 'Pendidikan, komunikasi, kesabaran', 'Rumah Baca Bahari Tarakan (Contoh)', 'Dibuka', DATE_SUB(CURDATE(), INTERVAL 5 DAY)),
('evt-3', 'Paket Pangan untuk Warga Juata Laut', 'Sosial', DATE_SUB(CURDATE(), INTERVAL 3 DAY), '08:00', 'Juata Laut, Kecamatan Tarakan Utara, Kota Tarakan', NULL, 20, 'Persiapan dan distribusi paket pangan bagi warga yang membutuhkan melalui koordinasi dengan pengurus lingkungan. Data penerima bantuan tidak ditampilkan secara terbuka.', 'Logistik, kerja tim, komunikasi', 'Gerakan Berbagi Tarakan (Contoh)', 'Selesai', DATE_SUB(CURDATE(), INTERVAL 20 DAY)),
('evt-4', 'Gotong Royong Bersihkan Area Drainase', 'Lingkungan', DATE_ADD(CURDATE(), INTERVAL 12 DAY), '07:00', 'Sebengkok, Kecamatan Tarakan Tengah, Kota Tarakan', NULL, 18, 'Kegiatan kerja bakti membersihkan sampah di area sekitar saluran drainase dan edukasi warga tentang pencegahan genangan. Relawan tidak diperbolehkan masuk ke saluran tertutup atau menangani pekerjaan teknis berisiko.', 'Kerja tim, kepedulian lingkungan, keselamatan', 'Warga Peduli Tarakan (Contoh)', 'Dibuka', DATE_SUB(CURDATE(), INTERVAL 2 DAY)),
('evt-5', 'Dukungan Edukasi Gizi Keluarga', 'Kesehatan', DATE_ADD(CURDATE(), INTERVAL 18 DAY), '08:30', 'Pantai Amal, Kecamatan Tarakan Timur, Kota Tarakan', NULL, 12, 'Relawan membantu registrasi, dokumentasi, dan logistik kegiatan edukasi gizi keluarga yang dipandu tenaga kesehatan atau kader. Relawan tidak melakukan diagnosis maupun tindakan medis.', 'Administrasi, komunikasi, empati', 'Sahabat Sehat Tarakan (Contoh)', 'Dibuka', DATE_SUB(CURDATE(), INTERVAL 1 DAY))
ON DUPLICATE KEY UPDATE `id` = `events`.`id`;

INSERT INTO `applications` (`id`, `code`, `event_id`, `user_id`, `motivation`, `submitted_at`, `status`, `review_note`) VALUES
('app-1', 'RR-2026-A1B2C', 'evt-1', 'vol-1', 'Saya ingin membantu menjaga kebersihan pesisir Tarakan dan mendokumentasikan kegiatan komunitas.', DATE_SUB(CURDATE(), INTERVAL 2 DAY), 'Menunggu Verifikasi', ''),
('app-2', 'RR-2026-D4E5F', 'evt-1', 'vol-2', 'Saya siap membantu perlengkapan dan logistik kegiatan.', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'Diterima', 'Selamat bergabung.'),
('app-3', 'RR-2026-G7H8J', 'evt-2', 'vol-3', 'Saya senang mendampingi anak-anak belajar dan meningkatkan literasi.', DATE_SUB(CURDATE(), INTERVAL 4 DAY), 'Diterima', 'Selamat bergabung.'),
('app-4', 'RR-2026-K2L3M', 'evt-3', 'vol-1', 'Saya ingin membantu kegiatan sosial di sekitar tempat tinggal.', DATE_SUB(CURDATE(), INTERVAL 15 DAY), 'Diterima', 'Terima kasih atas kontribusinya.')
ON DUPLICATE KEY UPDATE `id` = `applications`.`id`;

INSERT INTO `tasks` (`id`, `event_id`, `user_id`, `title`, `due_date`, `status`, `notes`) VALUES
('task-1', 'evt-1', 'vol-2', 'Menyiapkan perlengkapan kebersihan', DATE_ADD(CURDATE(), INTERVAL 4 DAY), 'Dalam Proses', 'Menyiapkan sarung tangan, penjepit sampah, dan kantong pilah.'),
('task-2', 'evt-2', 'vol-3', 'Menyiapkan materi literasi', DATE_ADD(CURDATE(), INTERVAL 8 DAY), 'Belum Dimulai', 'Menyiapkan bahan bacaan dan alat tulis.'),
('task-3', 'evt-3', 'vol-1', 'Mendampingi distribusi paket pangan', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'Selesai', 'Membantu distribusi paket pangan di Juata Laut.')
ON DUPLICATE KEY UPDATE `id` = `tasks`.`id`;

INSERT INTO `attendance` (`id`, `event_id`, `user_id`, `date`, `status`) VALUES
('att-1', 'evt-3', 'vol-1', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'Hadir'),
('att-2', 'evt-3', 'vol-2', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'Hadir')
ON DUPLICATE KEY UPDATE `id` = `attendance`.`id`;

INSERT INTO `contributions` (`id`, `task_id`, `event_id`, `user_id`, `activity`, `date`, `hours`, `note`) VALUES
('con-1', 'task-3', 'evt-3', 'vol-1', 'Mendampingi distribusi paket pangan', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 3.00, 'Membantu distribusi paket pangan di Juata Laut.')
ON DUPLICATE KEY UPDATE `id` = `contributions`.`id`;

COMMIT;
