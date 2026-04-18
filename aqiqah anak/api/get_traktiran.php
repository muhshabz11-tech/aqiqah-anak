<?php
// api/get_traktiran.php
require 'koneksi.php';
header('Content-Type: application/json');

try {
    // Mengambil 8 traktiran terbaru
    $stmt = $pdo->query("SELECT nama, nominal FROM traktiran ORDER BY dibuat_pada DESC LIMIT 8");
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['status' => 'success', 'data' => $data]);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>