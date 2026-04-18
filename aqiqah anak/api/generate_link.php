<?php
require 'koneksi.php';
header('Content-Type: application/json');
$data = json_decode(file_get_contents("php://input"), true);
if (isset($data['nama'])) {
    $nama = htmlspecialchars(strip_tags($data['nama']));
    $token = substr(md5(uniqid(rand(), true)), 0, 10);
    try {
        $stmt = $pdo->prepare("INSERT INTO tamu_undangan (nama, token) VALUES (?, ?)");
        if ($stmt->execute([$nama, $token])) {
            // Sesuaikan baseUrl dengan domain/localhost Anda
            $baseUrl = "http://localhost/aqiqah%20anak/index.html";
            $link = $baseUrl . "?token=" . $token;
            echo json_encode(['status' => 'success', 'link' => $link, 'token' => $token]);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Gagal membuat link']);
        }
    } catch (PDOException $e) {
        echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Nama kosong']);
}
?>