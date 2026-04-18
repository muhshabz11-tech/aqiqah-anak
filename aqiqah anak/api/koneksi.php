<?php
$envPath = __DIR__ . '/../.env';

if (!file_exists($envPath)) {
    die("File .env tidak ditemukan! Silakan buat file .env di root folder.");
}
$env = parse_ini_file($envPath);
$host = $env['DB_HOST'];
$user = $env['DB_USER'];
$pass = $env['DB_PASS'];
$db   = $env['DB_NAME'];
$koneksi = new mysqli($host, $user, $pass, $db);
if ($koneksi->connect_error) {
    die("Koneksi ke database gagal: " . $koneksi->connect_error);
}
$koneksi->set_charset("utf8mb4");
?>