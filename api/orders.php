<?php
require __DIR__ . '/../config/db.php';
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $body = json_decode(file_get_contents('php://input'), true);
    if (empty($body['items'])) json(['error' => 'Giỏ hàng trống'], 400);

    $pdo->beginTransaction();
    try {
        $tong = 0; 
        foreach ($body['items'] as $i) $tong += $i['price'] * $i['quantity'];

        $stmt = $pdo->prepare("INSERT INTO don_hang (ten_khach_hang, so_dien_thoai, email, dia_chi, tong_tien, phuong_thuc_tt, ghi_chu) VALUES (?,?,?,?,?,?,?)");
        $stmt->execute([
            $body['customer_name'], $body['phone'], $body['email'] ?? '', 
            $body['address'], $tong, $body['payment_method'] ?? 'COD', $body['note'] ?? ''
        ]);
        $maDon = $pdo->lastInsertId();

        $ins = $pdo->prepare("INSERT INTO chi_tiet_don_hang (ma_don_hang, ma_san_pham, ten_san_pham, gia, so_luong) VALUES (?,?,?,?,?)");
        foreach ($body['items'] as $i) {
            $ins->execute([$maDon, $i['id'], $i['name'], $i['price'], $i['quantity']]);
            $pdo->prepare("UPDATE san_pham SET so_luong_ton = so_luong_ton - ? WHERE ma_san_pham = ?")->execute([$i['quantity'], $i['id']]);
        }
        
        $pdo->commit(); 
        json(['success' => true, 'order_id' => $maDon, 'total' => $tong]);
    } catch (Exception $e) { 
        $pdo->rollBack(); 
        json(['error' => $e->getMessage()], 500); 
    }
}

if ($method === 'GET') {
    
    if (isset($_GET['email'])) {
        $email = $_GET['email'];
        $stmt = $pdo->prepare("SELECT * FROM don_hang WHERE email = ? ORDER BY ngay_tao DESC");
        $stmt->execute([$email]);
        $donHang = $stmt->fetchAll();
        
        foreach ($donHang as &$don) {
            $stmt2 = $pdo->prepare("SELECT * FROM chi_tiet_don_hang WHERE ma_don_hang = ?");
            $stmt2->execute([$don['ma_don_hang']]);
            $don['chi_tiet'] = $stmt2->fetchAll();
        }
        json($donHang);
    }
    
    if (isset($_GET['admin']) && $_GET['admin'] == 'true') {
        $sql = "SELECT * FROM don_hang ORDER BY ngay_tao DESC";
        $donHang = $pdo->query($sql)->fetchAll();
        
        foreach ($donHang as &$don) {
            $stmt2 = $pdo->prepare("SELECT * FROM chi_tiet_don_hang WHERE ma_don_hang = ?");
            $stmt2->execute([$don['ma_don_hang']]);
            $don['chi_tiet'] = $stmt2->fetchAll();
        }
        json($donHang);
    }
}
?>