<?php

// Pengaturan MySQL Workbench untuk proyek RuangRelawan Tarakan.
$host = '127.0.0.1';
$port = 3306;
$username = 'root';
$database = 'ruangrelawan_tarakan';
$password = getenv('DB_PASSWORD');
if ($password === false) {
    $password = ''; // Isi jika akun root memakai kata sandi.
}

$cekLangsung = realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__;
$conn = null;

try {
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
    $conn = new mysqli($host, $username, $password, $database, $port);
    $conn->set_charset('utf8mb4');
} catch (mysqli_sql_exception $error) {
    if (!$cekLangsung) {
        throw $error;
    }

    error_log('Koneksi MySQL RuangRelawan: ' . $error->getMessage());
    http_response_code(500);
    header('Content-Type: text/plain; charset=UTF-8');
    exit('Koneksi MySQL gagal. Periksa layanan MySQL, kata sandi, dan hasil impor database.');
}

if ($cekLangsung) {
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Koneksi MySQL berhasil. Database: ' . $database;
}
