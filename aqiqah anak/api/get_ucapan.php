<?php
require 'koneksi.php';
header('Content-Type: application/json');

try {
    $query = "SELECT u.*, t.nama as nama_asli 
              FROM ucapan u 
              LEFT JOIN tamu_undangan t ON u.token = t.token 
              ORDER BY u.dibuat_pada DESC";
    $result = $koneksi->query($query);
    if (!$result) {
        throw new Exception("Gagal mengambil data: " . $koneksi->error);
    }
    $ucapan = [];
    while ($row = $result->fetch_assoc()) {
        $ucapan[] = $row;
    }
    echo json_encode(['status' => 'success', 'data' => $ucapan]);
} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>