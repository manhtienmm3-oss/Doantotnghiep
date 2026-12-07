import { useState } from 'react';
import { Link } from 'react-router-dom';
import { API, dinhDangTien, dinhDangNgay } from '../api';
import './TrangThaiDonHang.css';

export default function TrangThaiDonHang() {
  const [soDienThoai, datSoDienThoai] = useState('');
  const [danhSachDon, datDanhSachDon] = useState(null);
  const [dangTai, datDangTai] = useState(false);

  const traCuu = async (e) => {
    e.preventDefault();
    if (!soDienThoai) return;
    
    datDangTai(true);
    try {
      const kq = await API.get(`/orders.php?so_dien_thoai=${soDienThoai}`);
      datDanhSachDon(kq.data);
    } catch (loi) {
      console.error(loi);
    } finally {
      datDangTai(false);
    }
  };

  const cacBuoc = [
    { key: 'cho_xac_nhan', ten: 'Chờ xử lý' },
    { key: 'da_xac_nhan', ten: 'Đã xác nhận' },
    { key: 'dang_giao', ten: 'Đang giao hàng' },
    { key: 'hoan_thanh', ten: 'Hoàn thành' },
  ];

  return (
    <div className="container" style={{ padding: '40px 15px', minHeight: '60vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>Tra Cứu Đơn Hàng</h1>
          <p style={{ color: '#64748b', marginTop: '10px' }}>Nhập số điện thoại bạn đã dùng để đặt hàng để xem trạng thái đơn.</p>
        </div>

        <form onSubmit={traCuu} style={{ display: 'flex', gap: '10px', maxWidth: '500px', margin: '0 auto 40px' }}>
          <input 
            type="text" 
            placeholder="Nhập số điện thoại của bạn..." 
            value={soDienThoai}
            onChange={(e) => datSoDienThoai(e.target.value)}
            style={{ flex: 1, padding: '14px', border: '1px solid #cbd5e1', borderRadius: '8px', outline: 'none' }}
          />
          <button type="submit" disabled={dangTai} style={{ padding: '0 25px', background: 'var(--primary)', color: '#333', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>
            {dangTai ? 'Đang tìm...' : 'Tra cứu'}
          </button>
        </form>

        {danhSachDon && danhSachDon.length === 0 && (
          <div style={{ textAlign: 'center', background: '#fff', padding: '30px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <p style={{ color: '#dc2626', fontWeight: '600' }}>Không tìm thấy đơn hàng nào với số điện thoại này.</p>
          </div>
        )}

        {danhSachDon && danhSachDon.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {danhSachDon.map(don => (
              <div key={don.ma_don_hang} style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', overflow: 'hidden' }}>

                <div style={{ background: '#f8fafc', padding: '15px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <span style={{ fontWeight: '800', fontSize: '16px', color: '#0f172a' }}>Đơn hàng #{don.ma_don_hang}</span>
                    <span style={{ marginLeft: '15px', fontSize: '13px', color: '#64748b' }}>Ngày đặt: {dinhDangNgay(don.ngay_tao)}</span>
                  </div>
                  <div style={{ fontWeight: '700', color: don.trang_thai === 'da_huy' ? '#dc2626' : '#2563eb' }}>
                    {don.trang_thai === 'da_huy' ? 'Đã hủy' : don.trang_thai === 'hoan_thanh' ? 'Giao thành công' : 'Đang xử lý'}
                  </div>
                </div>

                {don.trang_thai !== 'da_huy' && (
                  <div className="tien-trinh-box">
                    {cacBuoc.map((buoc, index) => {
                      const viTriHienTai = cacBuoc.findIndex(b => b.key === don.trang_thai);
                      const daXong = index <= viTriHienTai;
                      const laHienTai = index === viTriHienTai;

                      return (
                        <div key={buoc.key} className="buoc-tien-trinh">
                          <div className={`vong-tron ${daXong ? 'da-xong' : ''} ${laHienTai ? 'hien-tai' : ''}`}>
                            {daXong ? '✓' : index + 1}
                          </div>
                          <span className={`ten-buoc ${daXong ? 'chu-dam' : ''}`}>{buoc.ten}</span>
                          {index < cacBuoc.length - 1 && (
                            <div className={`duong-ke ${daXong && index < viTriHienTai ? 'da-xong' : ''}`}></div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div style={{ padding: '20px' }}>
                  {don.chi_tiet && don.chi_tiet.map((ct, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '14px', color: '#333' }}>
                      <span>{ct.ten_san_pham} <b style={{ color: '#64748b' }}>x{ct.so_luong}</b></span>
                      <span style={{ fontWeight: '600' }}>{dinhDangTien(ct.gia * ct.so_luong)}</span>
                    </div>
                  ))}
                  
                  <div style={{ borderTop: '1px dashed #cbd5e1', marginTop: '15px', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '15px', fontWeight: '600' }}>Tổng thanh toán:</span>
                    <span style={{ fontSize: '20px', fontWeight: '800', color: '#dc2626' }}>{dinhDangTien(don.tong_tien)}</span>
                  </div>
                  <div style={{ marginTop: '10px', fontSize: '13px', color: '#64748b', textAlign: 'right' }}>
                    Phương thức: {don.phuong_thuc_tt}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}