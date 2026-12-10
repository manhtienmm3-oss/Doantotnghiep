import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API } from '../api';
import { dungNguoiDung } from '../context/NguoiDungContext';

export default function BaoHanh() {
  const { nguoiDung } = dungNguoiDung();
  const [danhSachDon, datDanhSachDon] = useState([]);
  const [dangTai, datDangTai] = useState(true);

  useEffect(() => {
    if (!nguoiDung) {
      datDangTai(false);
      return;
    }

    API.get(`/orders.php?email=${nguoiDung.email}`)
      .then(kq => {
        const donHopLe = kq.data.filter(d => d.trang_thai !== 'da_huy');
        datDanhSachDon(donHopLe);
        datDangTai(false);
      })
      .catch(loi => {
        console.error(loi);
        datDangTai(false);
      });
  }, [nguoiDung]);

  if (!nguoiDung) {
    return (
      <div className="container" style={{ padding: '60px 15px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '15px' }}>Bạn cần đăng nhập để xem bảo hành</h2>
        <Link to="/dang-nhap" style={{ padding: '12px 24px', background: 'var(--primary)', color: '#333', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none' }}>
          Đi đến Đăng nhập
        </Link>
      </div>
    );
  }

  if (dangTai) return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>Đang tải dữ liệu...</div>;

  return (
    <div className="container" style={{ padding: '40px 15px', minHeight: '60vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>Lịch Sử Bảo Hành</h1>
          <p style={{ color: '#64748b', marginTop: '10px' }}>Thiết bị của <b>{nguoiDung.ho_ten}</b> đã mua tại ViệtPhone.</p>
        </div>

        {danhSachDon.length === 0 && (
          <div style={{ textAlign: 'center', background: '#fff', padding: '30px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
            <p style={{ color: '#64748b', fontWeight: '600' }}>Bạn chưa có thiết bị nào được mua.</p>
          </div>
        )}

        {danhSachDon.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {danhSachDon.map(don => (
              don.chi_tiet && don.chi_tiet.map((sp, idx) => (
                <div key={`${don.ma_don_hang}-${idx}`} style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '5px' }}>{sp.ten_san_pham}</h3>
                    <p style={{ fontSize: '13px', color: '#64748b' }}>Mã đơn: #{don.ma_don_hang}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ display: 'inline-block', background: '#dcfce7', color: '#166534', padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', marginBottom: '5px' }}>
                      Còn hạn bảo hành
                    </span>
                    <p style={{ fontSize: '13px', color: '#64748b' }}>
                      Hạn BH: <b>12 tháng</b>
                    </p>
                  </div>
                </div>
              ))
            ))}
          </div>
        )}
      </div>
    </div>
  );
}