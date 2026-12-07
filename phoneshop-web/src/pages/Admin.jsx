import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { API, dinhDangTien } from '../api';
import './Admin.css';

export default function Admin() {
  const [tab, datTab] = useState('tong-quan');
  const [data, datData] = useState({ doanh_thu: 0, don_moi: 0, sap_het_hang: 0, tong_khach: 0 });
  const [bieuDo, datBieuDo] = useState([]);
  const [sanPham, datSanPham] = useState([]);
  const [khachHang, datKhachHang] = useState([]);
  const [nhanVien, datNhanVien] = useState([]);
  const [modal, datModal] = useState(null);

  const taiDuLieu = () => {
    API.get('/admin_api.php?action=tong_quan').then(r => datData(r.data)).catch(e => console.log(e));
    API.get('/admin_api.php?action=bieu_do_doanh_thu').then(r => datBieuDo(r.data)).catch(e => console.log(e));
    API.get('/admin_api.php?action=lay_san_pham').then(r => datSanPham(r.data)).catch(e => console.log(e));
    API.get('/admin_api.php?action=khach_hang').then(r => datKhachHang(r.data)).catch(e => console.log(e));
    API.get('/admin_api.php?action=nhan_vien').then(r => datNhanVien(r.data)).catch(e => console.log(e));
  };

  useEffect(() => {
    taiDuLieu();
  }, []);

  const capNhatKho = async (ma_sp, so_luong_moi, trang_thai_moi) => {
    await API.post('/admin_api.php?action=cap_nhat_kho', {
      ma_san_pham: ma_sp, so_luong_ton: so_luong_moi, trang_thai: trang_thai_moi
    });
    taiDuLieu();
  };

  const luuSanPham = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const duLieu = Object.fromEntries(form.entries());
    
    if (modal.type === 'them') {
      await API.post('/admin_api.php?action=them_san_pham', duLieu);
    } else {
      await API.post('/admin_api.php?action=sua_san_pham', { ...duLieu, ma_san_pham: modal.data.ma_san_pham });
    }
    
    alert('Lưu thành công!');
    datModal(null);
    taiDuLieu();
  };

  return (
    <div className="admin-layout">
      <div className="admin-sidebar">
        <h2>ADMIN PANEL</h2>
        <Link to="/" className="btn-ve-shop">← Về trang bán hàng</Link>
        <ul>
          <li className={tab === 'tong-quan' ? 'active' : ''} onClick={() => datTab('tong-quan')}>📊 Tổng quan</li>
          <li className={tab === 'kho' ? 'active' : ''} onClick={() => datTab('kho')}>📦 Quản lý Kho</li>
          <li className={tab === 'khach' ? 'active' : ''} onClick={() => datTab('khach')}>👥 Khách hàng</li>
          <li className={tab === 'nhanvien' ? 'active' : ''} onClick={() => datTab('nhanvien')}>🧑‍💼 Nhân viên</li>
        </ul>
        
        <Link to="/quan-ly-don-hang" style={{ display: 'block', marginTop: '30px', padding: '12px', background: '#2563eb', color: '#fff', textAlign: 'center', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
          🚚 Xử lý Đơn hàng
        </Link>
      </div>

      <div className="admin-content">
        {tab === 'tong-quan' && (
          <div>
            <h1>Tổng quan cửa hàng</h1>
            <div className="cards-grid">
              <div className="card-doanh-thu">
                <p>Doanh thu (Hoàn thành)</p>
                <h3>{dinhDangTien(data.doanh_thu)}</h3>
              </div>

              <Link 
                to="/quan-ly-don-hang" 
                style={{ 
                  textDecoration: 'none', 
                  display: 'block',
                  background: '#fff',
                  padding: '20px',
                  borderRadius: '12px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  borderLeft: '5px solid #2563eb',
                  transition: '0.2s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 5px 15px rgba(37, 99, 235, 0.15)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)'; }}
              >
                <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '600', marginBottom: '10px' }}>Đơn hàng chờ xử lý</p>
                <h3 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a', margin: 0 }}>{data.don_moi}</h3>
              </Link>

              <div className="card-canh-bao">
                <p>Sản phẩm sắp hết (≤5)</p>
                <h3>{data.sap_het_hang}</h3>
              </div>
              <div className="card-khach">
                <p>Tổng số khách hàng</p>
                <h3>{data.tong_khach}</h3>
              </div>
            </div>

            <div className="bieu-do-box">
              <h2>Biểu đồ doanh thu 7 ngày qua</h2>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <LineChart data={bieuDo}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="ngay" />
                    <YAxis tickFormatter={(val) => `${val/1000000}M`} />
                    <Tooltip formatter={(val) => dinhDangTien(val)} />
                    <Line type="monotone" dataKey="doanh_thu" stroke="#2563eb" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {tab === 'kho' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h1>Quản lý Kho hàng</h1>
              <button 
                onClick={() => datModal({ type: 'them', data: { ten_san_pham: '', gia: '', so_luong_ton: '', hinh_anh: '', thuong_hieu: '', man_hinh: '', ram: '', bo_nho: '' } })}
                style={{ background: '#2563eb', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}
              >
                + Thêm Sản Phẩm
              </button>
            </div>

            <table className="admin-table">
              <thead>
                <tr>
                  <th>Ảnh</th><th>Tên sản phẩm</th><th>Giá bán</th><th>Tồn kho</th><th>Trạng thái</th><th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {sanPham.map(sp => (
                  <tr key={sp.ma_san_pham}>
                    <td><img src={sp.hinh_anh} width="40" alt="" style={{ borderRadius: '4px', objectFit: 'contain' }}/></td>
                    <td>{sp.ten_san_pham}</td>
                    <td style={{ color: 'var(--red)', fontWeight: 'bold' }}>{dinhDangTien(sp.gia)}</td>
                    <td>
                      <span className={sp.so_luong_ton <= 5 ? 'text-canh-bao' : ''}>
                        {sp.so_luong_ton}
                      </span>
                    </td>
                    <td>
                      <span className={`status ${sp.trang_thai}`}>
                        {sp.trang_thai === 'dang_ban' ? 'Đang bán' : 'Ngừng bán'}
                      </span>
                    </td>
                    <td>
                      <button className="btn-nhap" style={{ background: '#eab308', color: '#000' }} onClick={() => datModal({ type: 'sua', data: sp })}>
                        Sửa
                      </button>
                      <button className="btn-toggle" onClick={() => {
                        const tt = sp.trang_thai === 'dang_ban' ? 'ngung_ban' : 'dang_ban';
                        capNhatKho(sp.ma_san_pham, sp.so_luong_ton, tt);
                      }}>
                        {sp.trang_thai === 'dang_ban' ? 'Ngừng bán' : 'Mở bán'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'khach' && (
          <div>
            <h1>Thông tin Khách hàng</h1>
            <table className="admin-table">
              <thead><tr><th>Khách hàng</th><th>SĐT</th><th>Số đơn đã mua</th><th>Tổng chi tiêu</th></tr></thead>
              <tbody>
                {khachHang.map((kh, idx) => (
                  <tr key={idx}>
                    <td>{kh.ten_khach_hang}</td>
                    <td>{kh.so_dien_thoai}</td>
                    <td>{kh.so_don}</td>
                    <td style={{ color: 'var(--red)', fontWeight: 'bold' }}>{dinhDangTien(kh.tong_chi)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'nhanvien' && (
          <div>
            <h1>Quản lý Nhân viên</h1>
            <table className="admin-table">
              <thead><tr><th>Tên NV</th><th>Vai trò</th><th>SĐT</th><th>Ngày vào làm</th><th>Doanh số</th><th>Trạng thái</th></tr></thead>
              <tbody>
                {nhanVien.map(nv => (
                  <tr key={nv.ma_nhan_vien}>
                    <td><b>{nv.ho_ten}</b></td>
                    <td>{nv.vai_tro}</td>
                    <td>{nv.so_dien_thoai}</td>
                    <td>{nv.ngay_vao_lam}</td>
                    <td style={{ color: 'var(--blue)', fontWeight: 'bold' }}>{dinhDangTien(nv.doanh_so)}</td>
                    <td><span className={`status ${nv.trang_thai}`}>{nv.trang_thai === 'dang_lam' ? 'Đang làm' : 'Nghỉ việc'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', padding: '30px', borderRadius: '12px', width: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 style={{ marginBottom: '20px', color: '#333' }}>
              {modal.type === 'them' ? 'Thêm Sản Phẩm Mới' : 'Chỉnh Sửa Sản Phẩm'}
            </h2>
            <form onSubmit={luuSanPham} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              
              <label style={{ fontWeight: '600', fontSize: '14px' }}>Tên sản phẩm:</label>
              <input name="ten_san_pham" defaultValue={modal.data.ten_san_pham} required style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />

              <label style={{ fontWeight: '600', fontSize: '14px' }}>Giá bán (VNĐ):</label>
              <input name="gia" type="number" defaultValue={modal.data.gia} required style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />

              <label style={{ fontWeight: '600', fontSize: '14px' }}>Số lượng tồn kho:</label>
              <input name="so_luong_ton" type="number" defaultValue={modal.data.so_luong_ton} required style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />

              {modal.type === 'them' && (
                <>
                  <label style={{ fontWeight: '600', fontSize: '14px' }}>Link ảnh (VD: /ip16.jpg):</label>
                  <input name="hinh_anh" placeholder="/ten-anh.jpg" required style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  
                  <label style={{ fontWeight: '600', fontSize: '14px' }}>Hãng:</label>
                  <input name="thuong_hieu" placeholder="Apple, Samsung..." required style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ fontWeight: '600', fontSize: '14px' }}>Màn hình:</label>
                      <input name="man_hinh" placeholder="6.1 inch..." style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                    </div>
                    <div>
                      <label style={{ fontWeight: '600', fontSize: '14px' }}>RAM:</label>
                      <input name="ram" placeholder="8 GB" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                    </div>
                    <div>
                      <label style={{ fontWeight: '600', fontSize: '14px' }}>Bộ nhớ:</label>
                      <input name="bo_nho" placeholder="256 GB" style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '6px' }} />
                    </div>
                  </div>
                </>
              )}

              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button type="button" onClick={() => datModal(null)} style={{ flex: 1, padding: '12px', border: '1px solid #ddd', background: '#f8fafc', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>Hủy</button>
                <button type="submit" style={{ flex: 1, padding: '12px', border: 'none', background: '#2563eb', color: '#fff', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Lưu Lại</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}