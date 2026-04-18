<?php
require 'koneksi.php';
header('Content-Type: application/json');
$data = json_decode(file_get_contents("php://input"), true);
if (!isset($data['token']) || empty($data['token'])) {
    echo json_encode(['status' => 'error', 'message' => 'sai ga kenal kamu siapa, pake link undangan yang dikirimin ayah, ya 🥺']);
    exit;
}
$token = htmlspecialchars(strip_tags($data['token']));
try {
    $stmt_check = $koneksi->prepare("SELECT nama FROM tamu_undangan WHERE token = ?");
    $stmt_check->bind_param("s", $token);
    $stmt_check->execute();
    $result = $stmt_check->get_result();
    $tamu = $result->fetch_assoc();
    if (!$tamu) {
        echo json_encode(['status' => 'error', 'message' => 'Hmm, link undangannya kayaknya palsu deh. Minta link yang asli ke ayah Sai ya!']);
        exit;
    }
    if (isset($data['nama']) && isset($data['pesan']) && isset($data['kehadiran'])) {
        $nama = htmlspecialchars(strip_tags($data['nama']));
        $pesan = htmlspecialchars(strip_tags($data['pesan']));
        $kehadiran = htmlspecialchars(strip_tags($data['kehadiran']));
        $ip_address = $_SERVER['REMOTE_ADDR'] ?? 'Unknown';
        $user_agent = $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown';
        $stmt = $koneksi->prepare("INSERT INTO ucapan (nama, kehadiran, pesan, ip_address, user_agent, token) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("ssssss", $nama, $kehadiran, $pesan, $ip_address, $user_agent, $token);
        
        if ($stmt->execute()) {
            echo json_encode(['status' => 'success', 'message' => 'Ucapan berhasil dikirim']);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Gagal menyimpan ucapan']);
        }
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Data tidak lengkap']);
    }
} catch (Exception $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>