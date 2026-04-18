<?php
header('Content-Type: application/json');
$data = json_decode(file_get_contents("php://input"), true);
$nama = isset($data['nama']) ? $data['nama'] : 'Tamu Baik Hati';
$nominal = isset($data['nominal']) ? (int)$data['nominal'] : 0;
$pesan = isset($data['pesan']) ? $data['pesan'] : 'Traktir Sai';
if ($nominal < 10000) {
    echo json_encode(['status' => 'error', 'message' => 'Minimal traktir Rp 10.000']);
    exit;
}
$serverKey = 'SERVER KEY'; 
$orderId = 'SAI-' . time() . rand(100, 999);
$transaction_details = [
    'order_id' => $orderId,
    'gross_amount' => $nominal,
];

$customer_details = [
    'first_name' => $nama,
];

$item_details = [
    [
        'id' => 'T-01',
        'price' => $nominal,
        'quantity' => 1,
        'name' => 'Traktiran buat Syahira'
    ]
];

$payload = [
    'transaction_details' => $transaction_details,
    'customer_details' => $customer_details,
    'item_details' => $item_details
];
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'https://app.sandbox.midtrans.com/snap/v1/transactions');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_POST, 1);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Accept: application/json',
    'Authorization: Basic ' . base64_encode($serverKey . ':')
]);

$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpcode == 201) {
    $res = json_decode($response, true);
    echo json_encode(['status' => 'success', 'token' => $res['token']]);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Gagal terhubung ke gateway pembayaran', 'debug' => $response]);
}
?>