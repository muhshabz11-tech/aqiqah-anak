<?php
require 'koneksi.php';
header('Content-Type: application/json');
$data = json_decode(file_get_contents("php://input"), true);
if (isset($data['id'])) {
    $id = (int)$data['id'];
    try {
        $stmt = $pdo->prepare("DELETE FROM ucapan WHERE id = ?");
        if ($stmt->execute([$id])) {
            echo json_encode(['status' => 'success', 'message' => 'Komentar berhasil dihapus']);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Gagal menghapus komentar']);
        }
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'ID tidak valid atau kosong']);
}
?>