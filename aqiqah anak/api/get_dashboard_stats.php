<?php
require 'koneksi.php';
header('Content-Type: application/json');
try {
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM ucapan");
    $totalUcapan = $stmt->fetch(PDO::FETCH_ASSOC)['total'];
    $stmt = $pdo->query("SELECT COUNT(*) as count, SUM(nominal) as sum FROM traktiran");
    $resTraktiran = $stmt->fetch(PDO::FETCH_ASSOC);
    $totalDonatur = $resTraktiran['count'];
    $totalFinance = $resTraktiran['sum'] ?? 0;
    $trends = [];
    for ($i = 6; $i >= 0; $i--) {
        $date = date('Y-m-d', strtotime("-$i days"));
        $label = date('d M', strtotime($date));
        $stmt = $pdo->prepare("SELECT 
            (SELECT COUNT(*) FROM ucapan WHERE DATE(dibuat_pada) = :tgl) + 
            (SELECT COUNT(*) FROM traktiran WHERE DATE(dibuat_pada) = :tgl) as gabungan");
        $stmt->execute(['tgl' => $date]);
        $count = $stmt->fetchColumn();

        $trends[] = [
            'date' => $date,
            'label' => $label,
            'value' => (int)$count
        ];
    }

    echo json_encode([
        'status' => 'success',
        'data' => [
            'totals' => [
                'visitors' => $totalUcapan * 2.5, 
                'wishes' => (int)$totalUcapan,
                'donors' => (int)$totalDonatur,
                'finance' => (int)$totalFinance
            ],
            'trends' => $trends
        ]
    ]);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>