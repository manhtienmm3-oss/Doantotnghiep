import { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { API, dinhDangTien } from '../api';
import { dungGioHang } from '../context/GioHangContext';
import { dungNguoiDung } from '../context/NguoiDungContext';
import './TrangChu.css';

export default function TrangChu() {
  const [duLieu, datDuLieu] = useState({ du_lieu: [], tong_san_pham: 0 });
  const [sapXep, datSapXep] = useState('moi_nhat');
  
  const { themVaoGio } = dungGioHang();
  const { nguoiDung } = dungNguoiDung();
  const navigate = useNavigate();
  
  const [searchParams] = useSearchParams();
  const tuKhoa = searchParams.get('tu_khoa') || '';

  const taiSanPham = async () => {
    try {
      const thamSo = { sap_xep: sapXep };
      if (tuKhoa) thamSo.tu_khoa = tuKhoa;
      
      const kq = await API.get('/products.php', { params: thamSo });
      datDuLieu(kq.data);
    } catch (error) {
      console.error("Lỗi tải sản phẩm", error);
    }
  };

  useEffect(() => { 
    taiSanPham(); 
  }, [tuKhoa, sapXep]); 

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
    <div className="trang-chu">
      <section className="hero container">
        <div className="banner-chinh">
          <img 
            src="banner.jpg" 
            alt="Khuyến mãi" 
            onError={(e) => {
              e.target.src = 'banner.jpg'; 
              e.target.style.objectFit = 'contain'; 
              e.target.style.background = '#fff'; 
              e.target.style.padding = '20px';
            }} 
          />
        </div>
        <div className="banner-phu">
          <div className="tin-tuc-header">
            <h3>ViệtPhone tin</h3>
            <a href="#">Xem tất cả &gt;</a>
          </div>
          <div className="tin-tuc-item">
            <img src="s25.jpg" alt="Bảo hành" />
            <p>Chính sách bảo hành 8 đổi 1 sản phẩm tại shop</p>
          </div>
        </div>
      </section>

      <section className="container cam-ket">
        <div className="cam-ket-box"><h3>100 nghìn</h3><p>Ưu đãi khách quen</p></div>
        <div className="cam-ket-box"><h3>12 tháng</h3><p>Luôn có ngày sale</p></div>
        <div className="cam-ket-box"><h3>03 tháng</h3><p>Nguồn & màn hình</p></div>
        <div className="cam-ket-box"><h3>0 Đ</h3><p>Trả góp 0%, chỉ cần thẻ</p></div>
      </section>

      <section className="danh-muc container">
        <div className="danh-muc-header">
          <div>
            <h2>DANH MỤC ĐIỆN THOẠI</h2>
            {tuKhoa ? (
              <p>Kết quả tìm kiếm cho: <b>"{tuKhoa}"</b> ({duLieu.tong_san_pham} sản phẩm)</p>
            ) : (
              <p>Hiển thị <b>{duLieu.tong_san_pham}</b> sản phẩm phù hợp với tiêu chí lọc.</p>
            )}
          </div>
          <div className="sap-xep">
            <span>Sắp xếp:</span>
            <select value={sapXep} onChange={(e) => datSapXep(e.target.value)}>
              <option value="moi_nhat">Nổi bật nhất</option>
              <option value="gia_tang">Giá tăng dần</option>
              <option value="gia_giam">Giá giảm dần</option>
            </select>
          </div>
        </div>

        <div className="grid-san-pham">
          {duLieu.du_lieu.length === 0 ? (
            <p style={{ padding: '20px', width: '100%', textAlign: 'center' }}>Không tìm thấy sản phẩm nào.</p>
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
      </section>
    </div>
  );
}