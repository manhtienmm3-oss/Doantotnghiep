import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API, dinhDangTien, dinhDangNgay } from '../api';
import './QuanLyDonHang.css'; 

export default function QuanLyDonHang() {
  const [donHang, datDonHang] = useState([]);
  const [trangThaiLoc, datTrangThaiLoc] = useState('tat_ca');

  const taiDonHang = () => {
    API.get('/orders.php?admin=true')
      .then(kq => datDonHang(kq.data))
      .catch(loi => console.error(loi));
  };

  useEffect(() => {
    taiDonHang();
  }, []);

  const capNhatTrangThai = async (maDon, trangThaiMoi) => {
    if (!window.confirm(`Bạn có chắc muốn chuyển đơn #${maDon} sang trạng thái này?`)) return;
    
    try {
      await API.post('/orders-update.php', { id: maDon, status: trangThaiMoi });
      taiDonHang();
    } catch (loi) {
      alert("Lỗi cập nhật trạng thái!");
    }
  };

  const donHangHienThi = trangThaiLoc === 'tat_ca' 
    ? donHang 
    : donHang.filter(d => d.trang_thai === trangThaiLoc);

  const mapTrangThai = {
    cho_xac_nhan: { ten: 'Chờ xử lý', mau: '#d97706', bg: '#fef3c7' },
    da_xac_nhan: { ten: 'Đã xác nhận', mau: '#2563eb', bg: '#dbeafe' },
    dang_giao: { ten: 'Đang giao', mau: '#7c3aed', bg: '#ede9fe' },
    hoan_thanh: { ten: 'Hoàn thành', mau: '#059669', bg: '#d1fae5' },
    da_huy: { ten: 'Đã hủy', mau: '#dc2626', bg: '#fee2e2' }
  };

  return (
    <div className="container" style={{ padding: '30px 15px', marginTop: '20px' }}>
      <div className="tieu-de-trang">
        <h1>📋 Quản lý Đơn hàng</h1>
        <div className="bo-loc">
          <span>Lọc trạng thái:</span>
          <select value={trangThaiLoc} onChange={(e) => datTrangThaiLoc(e.target.value)}>
            <option value="tat_ca">Tất cả đơn hàng</option>
            <option value="cho_xac_nhan">Chờ xử lý</option>
            <option value="da_xac_nhan">Đã xác nhận</option>
            <option value="dang_giao">Đang giao</option>
            <option value="hoan_thanh">Hoàn thành</option>
            <option value="da_huy">Đã hủy</option>
          </select>
        </div>
      </div>

      <div className="bang-don-hang-wrapper">
        <table className="bang-don-hang">
          <thead>
            <tr>
              <th>Mã Đơn</th>
              <th>Khách hàng</th>
              <th>Ngày đặt</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {donHangHienThi.length === 0 ? (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>Không có đơn hàng nào.</td></tr>
            ) : (
              donHangHienThi.map(don => (
                <tr key={don.ma_don_hang}>
                  <td><b>#{don.ma_don_hang}</b></td>
                  
                  <td>
                    <div className="thong-tin-khach">
                      <b>{don.ten_khach_hang}</b>
                      <span>SĐT: {don.so_dien_thoai}</span>
                      <span>ĐC: {don.dia_chi}</span>
                    </div>
                  </td>

                  <td>{dinhDangNgay(don.ngay_tao)}</td>

                  <td>
                    <span className="gia-tien">{dinhDangTien(don.tong_tien)}</span>
                    <span className="pt-thanh-toan">{don.phuong_thuc_tt}</span>
                  </td>

                  <td>
                    <span className="nhan-trang-thai" style={{ color: mapTrangThai[don.trang_thai]?.mau, background: mapTrangThai[don.trang_thai]?.bg }}>
                      {mapTrangThai[don.trang_thai]?.ten || don.trang_thai}
                    </span>
                  </td>

                  <td>
                    <div className="nhom-nut">
                      {don.trang_thai === 'cho_xac_nhan' && (
                        <>
                          <button className="btn-xac-nhan" onClick={() => capNhatTrangThai(don.ma_don_hang, 'da_xac_nhan')}>Xác nhận</button>
                          <button className="btn-huy" onClick={() => capNhatTrangThai(don.ma_don_hang, 'da_huy')}>Hủy</button>
                        </>
                      )}
                      
                      {don.trang_thai === 'da_xac_nhan' && (
                        <button className="btn-giao-hang" onClick={() => capNhatTrangThai(don.ma_don_hang, 'dang_giao')}>Giao hàng</button>
                      )}

                      {don.trang_thai === 'dang_giao' && (
                        <button className="btn-hoan-thanh" onClick={() => capNhatTrangThai(don.ma_don_hang, 'hoan_thanh')}>Hoàn thành</button>
                      )}

                      {(don.trang_thai === 'hoan_thanh' || don.trang_thai === 'da_huy') && (
                        <span style={{ fontSize: '13px', color: '#999' }}>Đã kết thúc</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}