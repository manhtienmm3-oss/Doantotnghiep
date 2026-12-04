import { useState } from 'react';
import { API, dinhDangTien } from '../api';
import { dungGioHang } from '../context/GioHangContext';

export default function GioHang() {
  const { gioHang, xoaKhoiGio, capNhatSoLuong, tongTien, xoaTatCa } = dungGioHang();
  const [thongTin, datThongTin] = useState({ ho_ten: '', so_dien_thoai: '', email: '', dia_chi: '', ghi_chu: '', phuong_thuc_tt: 'COD' });
  const [thongBao, datThongBao] = useState('');

  const datHang = async (e) => {
    e.preventDefault();
    if (gioHang.length === 0) return datThongBao('❌ Giỏ hàng đang trống!');
    try {
      const kq = await API.post('/orders.php', {
        customer_name: thongTin.ho_ten, 
        phone: thongTin.so_dien_thoai, 
        email: thongTin.email,
        address: thongTin.dia_chi, 
        note: thongTin.ghi_chu, 
        payment_method: thongTin.phuong_thuc_tt,
        items: gioHang.map(sp => ({ 
          id: sp.ma_san_pham, 
          name: sp.ten_san_pham, 
          price: sp.gia, 
          quantity: sp.so_luong 
        }))
      });
      datThongBao(`✅ Đặt hàng thành công! Mã đơn #${kq.data.order_id}.`);
      xoaTatCa();
    } catch (loi) {
      datThongBao('❌ Lỗi đặt hàng! Vui lòng thử lại.');
    }
  };

  return (
    <div className="container" style={{ padding: '40px 24px' }}>
      <h1 style={{ marginBottom: '20px' }}>🛒 Giỏ hàng của bạn</h1>
      
      {gioHang.length === 0 && <p>Chưa có sản phẩm nào trong giỏ hàng.</p>}
      
      {gioHang.map((sp) => (
        <div key={sp.ma_san_pham} style={{ display: 'flex', alignItems: 'center', gap: '20px', borderBottom: '1px solid #e2e8f0', padding: '16px 0' }}>
          <img src={sp.hinh_anh} alt={sp.ten_san_pham} width="80" style={{ borderRadius: '8px' }} />
          <div style={{ flex: 1 }}>
            <b>{sp.ten_san_pham}</b><br />
            <span style={{ color: '#64748b' }}>{dinhDangTien(sp.gia)}</span>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input type="number" min="1" value={sp.so_luong} onChange={(e) => capNhatSoLuong(sp.ma_san_pham, Number(e.target.value))} style={{ width: '60px', padding: '5px' }} />
            <button onClick={() => xoaKhoiGio(sp.ma_san_pham)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Xóa</button>
          </div>
        </div>
      ))}

      <h3 style={{ marginTop: '20px' }}>Tổng cộng: {dinhDangTien(tongTien)}</h3>

      {gioHang.length > 0 && (
        <form onSubmit={datHang} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px', marginTop: '30px', background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
          <h2>Thông tin thanh toán</h2>
          <input required placeholder="Họ và tên" value={thongTin.ho_ten} onChange={e => datThongTin({...thongTin, ho_ten: e.target.value})} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }} />
          <input required placeholder="Số điện thoại" value={thongTin.so_dien_thoai} onChange={e => datThongTin({...thongTin, so_dien_thoai: e.target.value})} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }} />
          <textarea required placeholder="Địa chỉ giao hàng" value={thongTin.dia_chi} onChange={e => datThongTin({...thongTin, dia_chi: e.target.value})} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }} />
          <button type="submit" style={{ padding: '12px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Đặt hàng ngay</button>
        </form>
      )}

      {thongBao && <p style={{ marginTop: '20px', color: 'green', fontWeight: 'bold' }}>{thongBao}</p>}
    </div>
  );
}