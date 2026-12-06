<?php
require __DIR__ . '/../config/db.php';

$hanh_dong = $_GET['action'] ?? '';

// 1. Lấy dữ liệu Tổng quan (Doanh thu, Đơn hàng, Kho)
if ($hanh_dong === 'tong_quan') {
    $doanhThu = $pdo->query("SELECT SUM(tong_tien) as tong FROM don_hang WHERE trang_thai = 'hoan_thanh'")->fetch()['tong'] ?? 0;
    $donHangMoi = $pdo->query("SELECT COUNT(*) as sl FROM don_hang WHERE trang_thai = 'cho_xac_nhan'")->fetch()['sl'];
    $sanPhamSapHet = $pdo->query("SELECT COUNT(*) as sl FROM san_pham WHERE so_luong_ton <= 5 AND trang_thai = 'dang_ban'")->fetch()['sl'];
    $tongKhach = $pdo->query("SELECT COUNT(DISTINCT so_dien_thoai) as sl FROM don_hang")->fetch()['sl'];

    json([
        'doanh_thu' => $doanhThu,
        'don_moi' => $donHangMoi,
        'sap_het_hang' => $sanPhamSapHet,
        'tong_khach' => $tongKhach
    ]);
}

// 2. Lấy Biểu đồ doanh thu 7 ngày qua
if ($hanh_dong === 'bieu_do_doanh_thu') {
    $sql = "SELECT DATE(ngay_tao) as ngay, SUM(tong_tien) as doanh_thu 
            FROM don_hang 
            WHERE trang_thai = 'hoan_thanh' AND ngay_tao >= DATE_SUB(NOW(), INTERVAL 7 DAY)
            GROUP BY DATE(ngay_tao) ORDER BY ngay ASC";
    json($pdo->query($sql)->fetchAll());
}

// 3. Quản lý Kho (Thêm/Sửa sản phẩm)
if ($hanh_dong === 'lay_san_pham') {
    json($pdo->query("SELECT * FROM san_pham ORDER BY so_luong_ton ASC")->fetchAll());
}

if ($hanh_dong === 'cap_nhat_kho' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare("UPDATE san_pham SET so_luong_ton = ?, gia = ?, trang_thai = ? WHERE ma_san_pham = ?");
    $stmt->execute([$b['so_luong_ton'], $b['gia'], $b['trang_thai'], $b['ma_san_pham']]);
    json(['thanh_cong' => true]);
}

// 4. Lấy danh sách khách hàng
if ($hanh_dong === 'khach_hang') {
    $sql = "SELECT ten_khach_hang, so_dien_thoai, COUNT(ma_don_hang) as so_don, SUM(tong_tien) as tong_chi 
            FROM don_hang GROUP BY so_dien_thoai ORDER BY tong_chi DESC";
    json($pdo->query($sql)->fetchAll());
}

// 5. Quản lý Nhân viên
if ($hanh_dong === 'nhan_vien') {
    json($pdo->query("SELECT * FROM nhan_vien ORDER BY doanh_so DESC")->fetchAll());
}
// 6. Thêm sản phẩm mới
if ($hanh_dong === 'them_san_pham' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare("INSERT INTO san_pham 
        (ten_san_pham, thuong_hieu, gia, gia_goc, so_luong_ton, hinh_anh, man_hinh, ram, bo_nho, ma_danh_muc) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $b['ten_san_pham'], $b['thuong_hieu'], $b['gia'], $b['gia_goc'], 
        $b['so_luong_ton'], $b['hinh_anh'], $b['man_hinh'], $b['ram'], $b['bo_nho'], 1 // Mặc định mã danh mục = 1
    ]);
    json(['thanh_cong' => true]);
}

// 7. Sửa thông tin sản phẩm (Giá, Tên, Kho...)
if ($hanh_dong === 'sua_san_pham' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare("UPDATE san_pham SET ten_san_pham=?, gia=?, so_luong_ton=? WHERE ma_san_pham=?");
    $stmt->execute([$b['ten_san_pham'], $b['gia'], $b['so_luong_ton'], $b['ma_san_pham']]);
    json(['thanh_cong' => true]);
}
?>