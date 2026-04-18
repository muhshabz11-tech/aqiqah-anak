<?php
// api/get_finance.php
require 'koneksi.php';
header('Content-Type: application/json');

try {
    // Ambil semua data traktiran, urutkan dari yang terbaru
    $stmt = $pdo->query("SELECT id, nama, nominal, pesan, dibuat_pada FROM traktiran ORDER BY dibuat_pada DESC");
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['status' => 'success', 'data' => $data]);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>