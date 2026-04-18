<?php
require 'koneksi.php';
header('Content-Type: application/json');

if (isset($_GET['token'])) {
    $token = htmlspecialchars(strip_tags($_GET['token']));

    try {
        $stmt = $pdo->prepare("SELECT nama FROM tamu_undangan WHERE token = ?");
        $stmt->execute([$token]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($result) {
            echo json_encode(['status' => 'success', 'nama' => $result['nama']]);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Token tidak valid']);
        }
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Tidak ada token']);
}
?>