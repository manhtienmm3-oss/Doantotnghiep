<?php
require __DIR__ . '/../config/db.php';

$tuKhoa = trim($_GET['tu_khoa'] ?? ''); 
$thuongHieu = trim($_GET['thuong_hieu'] ?? '');
$giaTu = (int)($_GET['gia_tu'] ?? 0); 
$giaDen = (int)($_GET['gia_den'] ?? 0);
$sapXep = trim($_GET['sap_xep'] ?? 'moi_nhat');

$dieuKien = []; 
$thamSo = [];

// BẮT BUỘC: Chỉ lấy sản phẩm đang bán
$dieuKien[] = "trang_thai = 'dang_ban'";

if ($tuKhoa !== '') { 
    $dieuKien[] = "(ten_san_pham LIKE :tu_khoa OR thuong_hieu LIKE :tu_khoa)"; 
    $thamSo[':tu_khoa'] = '%' . $tuKhoa . '%'; 
}
if ($thuongHieu !== '') { 
    $dieuKien[] = "thuong_hieu = :thuong_hieu"; 
    $thamSo[':thuong_hieu'] = $thuongHieu; 
}
if ($giaTu > 0) { 
    $dieuKien[] = "gia >= :gia_tu"; 
    $thamSo[':gia_tu'] = $giaTu; 
}
if ($giaDen > 0) { 
    $dieuKien[] = "gia <= :gia_den"; 
    $thamSo[':gia_den'] = $giaDen; 
}

$sapXepHopLe = ['gia_tang' => 'gia ASC', 'gia_giam' => 'gia DESC', 'moi_nhat' => 'ngay_tao DESC'];
$orderBy = $sapXepHopLe[$sapXep] ?? $sapXepHopLe['moi_nhat'];

$sql = "SELECT * FROM san_pham";
if ($dieuKien) {
    $sql .= " WHERE " . implode(' AND ', $dieuKien);
}
$sql .= " ORDER BY {$orderBy}";

$lenh = $pdo->prepare($sql);
foreach ($thamSo as $khoa => $giaTri) { 
    $lenh->bindValue($khoa, $giaTri); 
}
$lenh->execute();

json(['thanh_cong' => true, 'tong_san_pham' => $lenh->rowCount(), 'du_lieu' => $lenh->fetchAll()]);
?>