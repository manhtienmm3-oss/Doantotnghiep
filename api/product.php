<?php
require __DIR__ . '/../config/db.php';
$id = (int)($_GET['id'] ?? 0);
$stmt = $pdo->prepare("SELECT * FROM san_pham WHERE ma_san_pham = ?"); $stmt->execute([$id]);
$p = $stmt->fetch(); if (!$p) json(['error' => 'Không tìm thấy'], 404);
$r = $pdo->prepare("SELECT * FROM danh_gia WHERE ma_san_pham = ? ORDER BY ngay_tao DESC"); $r->execute([$id]);
$p['danh_gia'] = $r->fetchAll();
$p['diem_trung_binh'] = $r->rowCount() ? round(array_sum(array_column($p['danh_gia'],'so_sao'))/$r->rowCount(),1) : 5.0;
json($p);
?>