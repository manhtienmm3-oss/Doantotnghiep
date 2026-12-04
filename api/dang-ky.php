<?php
require __DIR__ . '/../config/db.php';
$b = json_decode(file_get_contents('php://input'), true);

if (empty($b['ho_ten']) || empty($b['email']) || empty($b['mat_khau'])) {
    json(['loi' => 'Vui lòng nhập đầy đủ thông tin'], 400);
}

$stmt = $pdo->prepare("SELECT * FROM nguoi_dung WHERE email = ?");
$stmt->execute([$b['email']]);
if ($stmt->rowCount() > 0) {
    json(['loi' => 'Email này đã được đăng ký'], 400);
}

$mk = password_hash($b['mat_khau'], PASSWORD_DEFAULT);
$stmt = $pdo->prepare("INSERT INTO nguoi_dung (ho_ten, email, mat_khau) VALUES (?,?,?)");
$stmt->execute([$b['ho_ten'], $b['email'], $mk]);

json(['thanh_cong' => true, 'thong_bao' => 'Đăng ký thành công!']);
?>