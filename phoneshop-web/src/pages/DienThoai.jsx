import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API, dinhDangTien } from '../api';
import { dungGioHang } from '../context/GioHangContext';
import './TrangChu.css'; // Dùng lại CSS của trang chủ cho đồng bộ

export default function DienThoai() {
  const [duLieu, datDuLieu] = useState({ du_lieu: [], tong_san_pham: 0 });
  const { themVaoGio } = dungGioHang();

  useEffect(() => {
    // Gọi API lấy toàn bộ sản phẩm
    API.get('/products.php')
      .then(kq => datDuLieu(kq.data))
      .catch(loi => console.error("Lỗi tải sản phẩm:", loi));
  }, []);

  return (
    <div className="container" style={{ padding: '30px 15px', marginTop: '20px' }}>
      
      {/* TIÊU ĐỀ DANH MỤC */}
      <div className="danh-muc-header" style={{ background: '#fff', padding: '15px', borderRadius: '8px', borderLeft: '4px solid var(--primary)', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '700', margin: 0, color: '#333', textTransform: 'uppercase' }}>TẤT CẢ ĐIỆN THOẠI</h2>
          <p style={{ margin: '5px 0 0', color: '#666', fontSize: '14px' }}>Khám phá <b>{duLieu.tong_san_pham}</b> mẫu điện thoại chính hãng mới nhất.</p>
        </div>
      </div>

      {/* LƯỚI SẢN PHẨM */}
      <div className="grid-san-pham">
        {duLieu.du_lieu.length === 0 ? (
          <p style={{ padding: '20px', width: '100%', textAlign: 'center' }}>Đang tải sản phẩm...</p>
        ) : (
          duLieu.du_lieu.map((sp) => (
            <div key={sp.ma_san_pham} className="card-san-pham">
              <Link to={`/san-pham/${sp.ma_san_pham}`} className="card-image">
                <img 
                  src={sp.hinh_anh} 
                  alt={sp.ten_san_pham} 
                  onError={(e) => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/15/15874.png'; }}
                />
              </Link>
              
              <div className="card-info">
                <h3 className="card-title">
                  <Link to={`/san-pham/${sp.ma_san_pham}`}>{sp.ten_san_pham}</Link>
                </h3>
                <p className="card-specs">{sp.man_hinh} • {sp.ram}/{sp.bo_nho}</p>
                
                <div className="card-price">
                  <span className="gia-hien-tai">{dinhDangTien(sp.gia)}</span>
                  {sp.gia_goc && <span className="gia-goc">{dinhDangTien(sp.gia_goc)}</span>}
                </div>
              </div>

              <div className="card-actions">
                {/* KIỂM TRA TỒN KHO: NẾU <= 0 THÌ HIỆN HẾT HÀNG */}
                {sp.so_luong_ton <= 0 ? (
                  <button 
                    style={{ 
                      width: '100%', padding: '10px', background: '#e2e8f0', 
                      color: '#64748b', border: 'none', borderRadius: '4px', 
                      fontWeight: '700', cursor: 'not-allowed' 
                    }}
                    disabled
                  >
                    HẾT HÀNG
                  </button>
                ) : (
                  <button className="btn-them" onClick={() => themVaoGio(sp)}>
                    THÊM VÀO GIỎ
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}