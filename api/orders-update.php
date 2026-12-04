<?php
require __DIR__ . '/../config/db.php';
$b = json_decode(file_get_contents('php://input'), true);
$stmt = $pdo->prepare("UPDATE don_hang SET trang_thai = ? WHERE ma_don_hang = ?");
$stmt->execute([$b['status'], $b['id']]);
json(['success' => true]);
?>