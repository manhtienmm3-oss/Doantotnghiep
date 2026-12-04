import { useEffect, useState } from 'react';
import { API, dinhDangTien, dinhDangNgay } from '../api';

export default function QuanLyDonHang() {
  const [ds, datDs] = useState([]);
  useEffect(() => { API.get('/orders.php').then(kq => datDs(kq.data)); }, []);

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <h1>📋 Quản lý đơn hàng</h1>
      <table style={{ width: '100%', textAlign: 'left', marginTop: '20px', borderCollapse: 'collapse' }}>
        <thead><tr><th>Mã</th><th>Khách</th><th>SĐT</th><th>Tổng tiền</th><th>Trạng thái</th></tr></thead>
        <tbody>
          {ds.map(don => (
            <tr key={don.ma_don_hang} style={{ borderBottom: '1px solid #eee' }}>
              <td>#{don.ma_don_hang}</td><td>{don.ten_khach_hang}</td><td>{don.so_dien_thoai}</td>
              <td>{dinhDangTien(don.tong_tien)}</td><td>{don.trang_thai}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}