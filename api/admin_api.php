<?php
require __DIR__ . '/../config/db.php';

$hanh_dong = $_GET['action'] ?? '';

if ($hanh_dong === 'tong_quan') {
    $doanhThu = $pdo->query("SELECT SUM(tong_tien) as tong FROM don_hang WHERE trang_thai = 'hoan_thanh'")->fetch()['tong'] ?? 0;
    $donHangMoi = $pdo->query("SELECT COUNT(*) as sl FROM don_hang WHERE trang_thai = 'cho_xac_nhan'")->fetch()['sl'];
    $sanPhamSapHet = $pdo->query("SELECT COUNT(*) as sl FROM san_pham WHERE so_luong_ton <= 5 AND trang_thai = 'dang_ban'")->fetch()['sl'];
    $tongKhach = $pdo->query("SELECT COUNT(DISTINCT so_dien_thoai) as sl FROM don_hang")->fetch()['sl'];
    json(['doanh_thu' => $doanhThu, 'don_moi' => $donHangMoi, 'sap_het_hang' => $sanPhamSapHet, 'tong_khach' => $tongKhach]);
}

if ($hanh_dong === 'bieu_do_doanh_thu') {
    $sql = "SELECT DATE(ngay_tao) as ngay, SUM(tong_tien) as doanh_thu FROM don_hang WHERE trang_thai = 'hoan_thanh' AND ngay_tao >= DATE_SUB(NOW(), INTERVAL 7 DAY) GROUP BY DATE(ngay_tao) ORDER BY ngay ASC";
    json($pdo->query($sql)->fetchAll());
}

if ($hanh_dong === 'lay_san_pham') { json($pdo->query("SELECT * FROM san_pham ORDER BY ma_san_pham DESC")->fetchAll()); }
if ($hanh_dong === 'them_san_pham' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("INSERT INTO san_pham (ten_san_pham, thuong_hieu, gia, gia_nhap, so_luong_ton, hinh_anh, man_hinh, ram, bo_nho, ma_danh_muc, trang_thai) VALUES (?,?,?,?,?,?,?,?,?,1,'dang_ban')")
        ->execute([$b['ten_san_pham'], $b['thuong_hieu'], $b['gia'], $b['gia_nhap'] ?? 0, $b['so_luong_ton'], $b['hinh_anh'], $b['man_hinh'], $b['ram'], $b['bo_nho']]);
    json(['thanh_cong' => true]);
}
if ($hanh_dong === 'sua_san_pham' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("UPDATE san_pham SET ten_san_pham=?, gia=?, gia_nhap=?, so_luong_ton=? WHERE ma_san_pham=?")
        ->execute([$b['ten_san_pham'], $b['gia'], $b['gia_nhap'] ?? 0, $b['so_luong_ton'], $b['ma_san_pham']]);
    json(['thanh_cong' => true]);
}
if ($hanh_dong === 'xoa_san_pham' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("DELETE FROM danh_gia WHERE ma_san_pham = ?")->execute([$b['ma_san_pham']]);
    $pdo->prepare("DELETE FROM san_pham WHERE ma_san_pham = ?")->execute([$b['ma_san_pham']]);
    json(['thanh_cong' => true]);
}

if ($hanh_dong === 'cap_nhat_kho' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("UPDATE san_pham SET so_luong_ton = ?, trang_thai = ? WHERE ma_san_pham = ?")->execute([$b['so_luong_ton'], $b['trang_thai'], $b['ma_san_pham']]);
    json(['thanh_cong' => true]);
}

if ($hanh_dong === 'lay_hang') { json($pdo->query("SELECT * FROM hang_dien_thoai")->fetchAll()); }
if ($hanh_dong === 'them_hang' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("INSERT INTO hang_dien_thoai (ten_hang) VALUES (?)")->execute([$b['ten_hang']]);
    json(['thanh_cong' => true]);
}
if ($hanh_dong === 'sua_hang' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("UPDATE hang_dien_thoai SET ten_hang = ? WHERE ma_hang = ?")->execute([$b['ten_hang'], $b['ma_hang']]);
    json(['thanh_cong' => true]);
}
if ($hanh_dong === 'xoa_hang' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("DELETE FROM hang_dien_thoai WHERE ma_hang = ?")->execute([$b['ma_hang']]);
    json(['thanh_cong' => true]);
}

if ($hanh_dong === 'lay_loai') { json($pdo->query("SELECT * FROM loai_dien_thoai")->fetchAll()); }
if ($hanh_dong === 'them_loai' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("INSERT INTO loai_dien_thoai (ten_loai) VALUES (?)")->execute([$b['ten_loai']]);
    json(['thanh_cong' => true]);
}
if ($hanh_dong === 'sua_loai' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("UPDATE loai_dien_thoai SET ten_loai = ? WHERE ma_loai = ?")->execute([$b['ten_loai'], $b['ma_loai']]);
    json(['thanh_cong' => true]);
}
if ($hanh_dong === 'xoa_loai' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->prepare("DELETE FROM loai_dien_thoai WHERE ma_loai = ?")->execute([$b['ma_loai']]);
    json(['thanh_cong' => true]);
}

if ($hanh_dong === 'lay_lich_su_kho') {
    $sql = "SELECT ls.*, sp.ten_san_pham FROM lich_su_kho ls LEFT JOIN san_pham sp ON ls.ma_san_pham = sp.ma_san_pham ORDER BY ls.ngay_tao DESC";
    json($pdo->query($sql)->fetchAll());
}
if ($hanh_dong === 'nhap_kho' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $pdo->beginTransaction();
    try {
        $pdo->prepare("UPDATE san_pham SET so_luong_ton = so_luong_ton + ? WHERE ma_san_pham = ?")->execute([$b['so_luong'], $b['ma_san_pham']]);
        $pdo->prepare("INSERT INTO lich_su_kho (ma_san_pham, loai_giao_dich, so_luong) VALUES (?, 'nhap_kho', ?)")->execute([$b['ma_san_pham'], $b['so_luong']]);
        $pdo->commit();
        json(['thanh_cong' => true]);
    } catch (Exception $e) { $pdo->rollBack(); json(['loi' => $e->getMessage()], 500); }
}

if ($hanh_dong === 'khach_hang') {
    json($pdo->query("SELECT ten_khach_hang, so_dien_thoai, COUNT(ma_don_hang) as so_don, SUM(tong_tien) as tong_chi FROM don_hang GROUP BY so_dien_thoai ORDER BY tong_chi DESC")->fetchAll());
}
if ($hanh_dong === 'nhan_vien') { json($pdo->query("SELECT * FROM nhan_vien ORDER BY doanh_so DESC")->fetchAll()); }
?>