import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { API, dinhDangTien } from '../api';
import { dungGioHang } from '../context/GioHangContext';
import { dungNguoiDung } from '../context/NguoiDungContext';
import { dungSoSanh } from '../context/SoSanhContext'; 

export default function ChiTietSanPham() {
  const { maSanPham } = useParams();
  const [sanPham, datSanPham] = useState(null);
  const [thongBao, datThongBao] = useState('');
  
  const { themVaoGio } = dungGioHang();
  const { nguoiDung } = dungNguoiDung();
  const { danhSachMa, batTatSoSanh } = dungSoSanh(); 
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/product.php?id=${maSanPham}`)
      .then(kq => datSanPham(kq.data))
      .catch(loi => console.error(loi));
  }, [maSanPham]);

  if (!sanPham) return <div className="container" style={{ padding: '40px', textAlign: 'center' }}>Đang tải thông tin sản phẩm...</div>;

  const dangSoSanh = danhSachMa.includes(sanPham.ma_san_pham);

  const xuLyThemVaoGio = () => {
    if (!nguoiDung) {
      alert('Vui lòng đăng nhập để mua hàng!');
      navigate('/dang-nhap');
      return;
    }
    themVaoGio(sanPham);
    datThongBao('Đã thêm vào giỏ hàng!');
    setTimeout(() => datThongBao(''), 3000);
  };

  const xuLyMuaNgay = () => {
    if (!nguoiDung) {
      alert('Vui lòng đăng nhập để mua hàng!');
      navigate('/dang-nhap');
      return;
    }
    themVaoGio(sanPham);
    navigate('/gio-hang');
  };

  const xuLySoSanh = () => {
    batTatSoSanh(sanPham.ma_san_pham);
    if (!dangSoSanh) {
      datThongBao('Đã thêm vào danh sách so sánh!');
    } else {
      datThongBao('Đã xóa khỏi danh sách so sánh!');
    }
    setTimeout(() => datThongBao(''), 3000);
  };

  return (
    <div className="container" style={{ padding: '40px 15px', display: 'flex', gap: '40px', flexWrap: 'wrap', background: '#fff', marginTop: '20px', borderRadius: '8px' }}>

      <div style={{ flex: 1, minWidth: '300px', maxWidth: '500px' }}>
        <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '20px' }}>
          <img src={sanPham.hinh_anh} alt={sanPham.ten_san_pham} style={{ width: '100%', objectFit: 'contain' }} />
        </div>
      </div>

      <div style={{ flex: 1, minWidth: '300px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          {sanPham.ten_san_pham}
        </h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', margin: '15px 0' }}>
          <span style={{ fontSize: '26px', fontWeight: '700', color: 'var(--red)' }}>
            {dinhDangTien(sanPham.gia)}
          </span>
          {sanPham.gia_goc && (
            <span style={{ fontSize: '16px', color: '#999', textDecoration: 'line-through' }}>
              {dinhDangTien(sanPham.gia_goc)}
            </span>
          )}
        </div>

        <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '25px' }}>{sanPham.mo_ta}</p>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', flexWrap: 'wrap' }}>
          <button 
            onClick={xuLyThemVaoGio} 
            style={{ flex: 1, minWidth: '130px', padding: '14px 10px', background: '#fff', color: 'var(--primary)', border: '2px solid var(--primary)', borderRadius: '8px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            Thêm giỏ
          </button>
          
          <button 
            onClick={xuLyMuaNgay} 
            style={{ flex: 1, minWidth: '130px', padding: '14px 10px', background: 'var(--red)', color: '#fff', border: '2px solid var(--red)', borderRadius: '8px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            Mua Ngay
          </button>

          <button 
            onClick={xuLySoSanh} 
            style={{ flex: 1, minWidth: '130px', padding: '14px 10px', background: dangSoSanh ? '#fff9e6' : '#fff', color: '#333', border: '2px solid var(--primary)', borderRadius: '8px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }}
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            {dangSoSanh ? 'Đã chọn' : 'So sánh'}
          </button>
        </div>
        
        {thongBao && <div style={{ color: 'var(--red)', fontWeight: '600', fontSize: '14px', marginBottom: '15px' }}>{thongBao}</div>}

        <h3 style={{ fontSize: '18px', fontWeight: '700', marginTop: '30px', marginBottom: '15px', color: '#333' }}>Thông số kỹ thuật</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
          <tbody>
            <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 0', color: '#666', width: '35%' }}>Màn hình</td><td style={{ fontWeight: '500' }}>{sanPham.man_hinh}</td></tr>
            <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 0', color: '#666' }}>Vi xử lý</td><td style={{ fontWeight: '500' }}>{sanPham.vi_xu_ly}</td></tr>
            <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 0', color: '#666' }}>RAM</td><td style={{ fontWeight: '500' }}>{sanPham.ram}</td></tr>
            <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 0', color: '#666' }}>Bộ nhớ trong</td><td style={{ fontWeight: '500' }}>{sanPham.bo_nho}</td></tr>
            <tr style={{ borderBottom: '1px solid #eee' }}><td style={{ padding: '12px 0', color: '#666' }}>Camera</td><td style={{ fontWeight: '500' }}>{sanPham.camera}</td></tr>
            <tr><td style={{ padding: '12px 0', color: '#666' }}>Pin</td><td style={{ fontWeight: '500' }}>{sanPham.pin}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}