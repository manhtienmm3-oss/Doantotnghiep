import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API, dinhDangTien } from '../api';
import { dungSoSanh } from '../context/SoSanhContext';

export default function SoSanh() {
  const { danhSachMa, xoaTatCa, batTatSoSanh } = dungSoSanh();
  const [danhSachSanPham, datDanhSachSanPham] = useState([]);

  // Tải thông tin chi tiết của các sản phẩm được chọn
  useEffect(() => {
    if (danhSachMa.length > 0) {
      Promise.all(
        danhSachMa.map((ma) => API.get(`/product.php?id=${ma}`).then((kq) => kq.data))
      ).then((duLieu) => datDanhSachSanPham(duLieu));
    } else {
      datDanhSachSanPham([]);
    }
  }, [danhSachMa]);

  // Nếu chưa chọn sản phẩm nào
  if (danhSachSanPham.length === 0) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center', background: '#fff', marginTop: '20px', borderRadius: '8px' }}>
        <img src="https://cdn-icons-png.flaticon.com/512/4150/4150897.png" alt="Trống" width="100" style={{ opacity: 0.5, marginBottom: '20px' }} />
        <h2>Chưa có sản phẩm nào để so sánh</h2>
        <p style={{ color: '#666', margin: '15px 0 25px' }}>Hãy quay lại trang chủ và chọn "So sánh" ở các sản phẩm bạn muốn.</p>
        <Link to="/" style={{ background: 'var(--primary)', color: '#333', padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none' }}>
          Về trang chủ
        </Link>
      </div>
    );
  }

  // Danh sách các trường thông số để hiển thị
  const thongSoHienThi = [
    { key: 'gia', ten: 'Giá bán', isPrice: true },
    { key: 'man_hinh', ten: 'Màn hình' },
    { key: 'vi_xu_ly', ten: 'Vi xử lý' },
    { key: 'ram', ten: 'RAM' },
    { key: 'bo_nho', ten: 'Bộ nhớ trong' },
    { key: 'camera', ten: 'Camera' },
    { key: 'pin', ten: 'Pin' },
    { key: 'he_dieu_hanh', ten: 'Hệ điều hành' },
  ];

  return (
    <div className="container" style={{ padding: '30px 15px', marginTop: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#333' }}>
          So sánh sản phẩm ({danhSachSanPham.length})
        </h1>
        <button 
          onClick={xoaTatCa} 
          style={{ background: '#fff', border: '1px solid #ddd', padding: '10px 16px', borderRadius: '6px', cursor: 'pointer', color: '#d82d2d', fontWeight: '600' }}
        >
          Xóa tất cả
        </button>
      </div>

      <div style={{ background: '#fff', borderRadius: '8px', overflow: 'auto', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead>
            <tr>
              <th style={{ padding: '20px', textAlign: 'left', width: '200px', borderBottom: '1px solid #eee', background: '#f8f9fa' }}>
                Sản phẩm
              </th>
              {danhSachSanPham.map((sp) => (
                <th key={sp.ma_san_pham} style={{ padding: '20px', borderBottom: '1px solid #eee', textAlign: 'center', width: '250px', position: 'relative' }}>
                  <button 
                    onClick={() => batTatSoSanh(sp.ma_san_pham)}
                    style={{ position: 'absolute', top: '10px', right: '10px', background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: '18px' }}
                    title="Bỏ so sánh"
                  >
                    ✕
                  </button>
                  <img src={sp.hinh_anh} alt={sp.ten_san_pham} style={{ width: '120px', height: '120px', objectFit: 'contain', marginBottom: '10px' }} />
                  <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>{sp.ten_san_pham}</h3>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {thongSoHienThi.map((thongSo, index) => (
              <tr key={thongSo.key} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px 20px', fontWeight: '600', color: '#555', background: index % 2 === 0 ? '#f8f9fa' : '#fff' }}>
                  {thongSo.ten}
                </td>
                {danhSachSanPham.map((sp) => (
                  <td key={sp.ma_san_pham} style={{ padding: '15px 20px', textAlign: 'center', color: thongSo.isPrice ? 'var(--red)' : '#333', fontWeight: thongSo.isPrice ? '700' : '400', background: index % 2 === 0 ? '#f8f9fa' : '#fff' }}>
                    {thongSo.isPrice ? dinhDangTien(sp[thongSo.key]) : (sp[thongSo.key] || '—')}
                  </td>
                ))}
              </tr>
            ))}
            {/* Nút mua hàng */}
            <tr>
              <td style={{ padding: '20px', background: '#fff' }}></td>
              {danhSachSanPham.map((sp) => (
                <td key={sp.ma_san_pham} style={{ padding: '20px', textAlign: 'center', background: '#fff' }}>
                   <Link to={`/san-pham/${sp.ma_san_pham}`} style={{ display: 'inline-block', background: 'var(--primary)', color: '#333', padding: '10px 20px', borderRadius: '6px', fontWeight: '700', textDecoration: 'none' }}>
                    Xem chi tiết
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}