import { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { API, dinhDangTien } from '../api';
import { dungGioHang } from '../context/GioHangContext';
import { dungNguoiDung } from '../context/NguoiDungContext';
import './TrangChu.css';

export default function DienThoai() {
  const [duLieu, datDuLieu] = useState({ du_lieu: [], tong_san_pham: 0 });
  const { themVaoGio } = dungGioHang();
  const { nguoiDung } = dungNguoiDung();
  const navigate = useNavigate();
  
  const [searchParams, setSearchParams] = useSearchParams();
  const hangHienTai = searchParams.get('hang') || 'Tất cả';

  useEffect(() => {
    const thamSo = {};
    if (hangHienTai !== 'Tất cả') thamSo.thuong_hieu = hangHienTai;
    
    API.get('/products.php', { params: thamSo })
      .then(kq => datDuLieu(kq.data))
      .catch(loi => console.error("Lỗi tải sản phẩm:", loi));
  }, [hangHienTai]);

  const danhSachHang = ['Tất cả', 'Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Google'];

  const xuLyThemVaoGio = (sp) => {
    if (!nguoiDung) {
      alert('Vui lòng đăng nhập để mua hàng!');
      navigate('/dang-nhap');
      return;
    }
    themVaoGio(sp);
  };

  const xuLyMuaNgay = (sp) => {
    if (!nguoiDung) {
      alert('Vui lòng đăng nhập để mua hàng!');
      navigate('/dang-nhap');
      return;
    }
    themVaoGio(sp);
    navigate('/gio-hang'); 
  };

  return (
    <div className="container" style={{ padding: '30px 15px', marginTop: '20px' }}>

      <div className="danh-muc-header" style={{ display: 'block', background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid var(--primary)' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', margin: '0 0 10px 0', color: '#333', textTransform: 'uppercase' }}>
          {hangHienTai === 'Tất cả' ? 'TẤT CẢ ĐIỆN THOẠI' : `ĐIỆN THOẠI ${hangHienTai.toUpperCase()}`}
        </h2>
        <p style={{ margin: '0 0 15px 0', color: '#666', fontSize: '14px' }}>Khám phá <b>{duLieu.tong_san_pham}</b> mẫu điện thoại chính hãng.</p>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {danhSachHang.map(hang => (
            <button 
              key={hang}
              onClick={() => setSearchParams(hang === 'Tất cả' ? {} : { hang })}
              style={{
                padding: '8px 20px', borderRadius: '20px', fontWeight: '600', cursor: 'pointer',
                border: hangHienTai === hang ? '1px solid var(--primary)' : '1px solid #ddd',
                background: hangHienTai === hang ? 'var(--primary)' : '#fff',
                color: hangHienTai === hang ? '#333' : '#666',
                transition: '0.2s'
              }}
            >
              {hang}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-san-pham">
        {duLieu.du_lieu.length === 0 ? (
          <p style={{ padding: '20px', width: '100%', textAlign: 'center' }}>Không có sản phẩm nào.</p>
        ) : (
          duLieu.du_lieu.filter(sp => sp.trang_thai === 'dang_ban').map((sp) => (
            <div key={sp.ma_san_pham} className="card-san-pham">
              <Link to={`/san-pham/${sp.ma_san_pham}`} className="card-image">
                <img src={sp.hinh_anh} alt={sp.ten_san_pham} onError={(e) => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/15/15874.png'; }} />
              </Link>
              
              <div className="card-info">
                <h3 className="card-title"><Link to={`/san-pham/${sp.ma_san_pham}`}>{sp.ten_san_pham}</Link></h3>
                <p className="card-specs">{sp.man_hinh} • {sp.ram}/{sp.bo_nho}</p>
                <div className="card-price">
                  <span className="gia-hien-tai">{dinhDangTien(sp.gia)}</span>
                  {sp.gia_goc && <span className="gia-goc">{dinhDangTien(sp.gia_goc)}</span>}
                </div>
              </div>

              <div className="card-actions" style={{ display: 'flex', gap: '5px' }}>
                {sp.so_luong_ton <= 0 ? (
                  <button style={{ width: '100%', padding: '10px', background: '#e2e8f0', color: '#64748b', border: 'none', borderRadius: '4px', fontWeight: '700', cursor: 'not-allowed' }} disabled>
                    HẾT HÀNG
                  </button>
                ) : (
                  <>
                    <button className="btn-them" onClick={() => xuLyThemVaoGio(sp)} style={{ flex: 1, padding: '10px 5px', fontSize: '13px' }}>
                      THÊM GIỎ
                    </button>
                    <button onClick={() => xuLyMuaNgay(sp)} style={{ flex: 1, padding: '10px 5px', fontSize: '13px', background: 'var(--red)', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: '600', cursor: 'pointer' }}>
                      MUA NGAY
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}