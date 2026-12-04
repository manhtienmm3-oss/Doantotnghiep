<?php
require __DIR__ . '/../config/db.php';
$b = json_decode(file_get_contents('php://input'), true);

$stmt = $pdo->prepare("SELECT * FROM nguoi_dung WHERE email = ?");
$stmt->execute([$b['email'] ?? '']);
$user = $stmt->fetch();

if ($user && password_verify($b['mat_khau'], $user['mat_khau'])) {
    // Ẩn mật khẩu trước khi trả về
    unset($user['mat_khau']);
    json(['thanh_cong' => true, 'nguoi_dung' => $user]);
} else {
    json(['loi' => 'Email hoặc mật khẩu không đúng'], 400);
}
?>