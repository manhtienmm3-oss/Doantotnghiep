<?php
require __DIR__ . '/../config/db.php';
$b = json_decode(file_get_contents('php://input'), true);
if (empty($b['product_id']) || empty($b['rating'])) json(['error'=>'Thiếu dữ liệu'], 400);
$stmt = $pdo->prepare("INSERT INTO danh_gia (ma_san_pham, ten_khach_hang, so_sao, noi_dung) VALUES (?,?,?,?)");
$stmt->execute([$b['product_id'], $b['customer_name'] ?? 'Ẩn danh', $b['rating'], $b['comment'] ?? '']);
json(['success' => true]);
?>