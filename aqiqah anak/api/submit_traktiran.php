<?php
require 'koneksi.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['nama']) && isset($data['nominal'])) {
    $nama = htmlspecialchars(strip_tags($data['nama']));
    $nominal = (int)$data['nominal'];
    $pesan = isset($data['pesan']) ? htmlspecialchars(strip_tags($data['pesan'])) : '';

    try {
        $stmt = $pdo->prepare("INSERT INTO traktiran (nama, nominal, pesan) VALUES (?, ?, ?)");
        if ($stmt->execute([$nama, $nominal, $pesan])) {
            echo json_encode(['status' => 'success']);
        } else {
            echo json_encode(['status' => 'error']);
        }
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Data tidak lengkap']);
}
?>