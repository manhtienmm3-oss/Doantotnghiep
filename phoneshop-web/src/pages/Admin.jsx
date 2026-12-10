import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { API, dinhDangTien, dinhDangNgay } from '../api';
import './Admin.css';

export default function Admin() {
  const [tab, datTab] = useState('tong-quan');
  const [data, datData] = useState({ doanh_thu: 0, don_moi: 0, sap_het_hang: 0, tong_khach: 0 });
  const [bieuDo, datBieuDo] = useState([]);
  const [sanPham, datSanPham] = useState([]);
  const [khachHang, datKhachHang] = useState([]);
  const [donHang, datDonHang] = useState([]);
  const [hangList, datHangList] = useState([]);
  const [loaiList, datLoaiList] = useState([]);
  const [lichSuKho, datLichSuKho] = useState([]);
  
  const [modal, setModal] = useState(null);
  const [trangThaiLoc, datTrangThaiLoc] = useState('tat_ca');
  const [nhapKhoData, setNhapKhoData] = useState({ ma_san_pham: '', so_luong: 1 });

  const taiDuLieu = () => {
    API.get('/admin_api.php?action=tong_quan').then(r => datData(r.data || {})).catch(() => {});
    API.get('/admin_api.php?action=bieu_do_doanh_thu').then(r => datBieuDo(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    API.get('/admin_api.php?action=lay_san_pham').then(r => datSanPham(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    API.get('/admin_api.php?action=khach_hang').then(r => datKhachHang(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    API.get('/admin_api.php?action=lay_hang').then(r => datHangList(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    API.get('/admin_api.php?action=lay_loai').then(r => datLoaiList(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    API.get('/admin_api.php?action=lay_lich_su_kho').then(r => datLichSuKho(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    API.get('/orders.php?admin=true').then(r => datDonHang(Array.isArray(r.data) ? r.data : [])).catch(() => {});
  };

  useEffect(() => { taiDuLieu(); }, []);

  const luuSanPham = async (e) => {
    e.preventDefault();
    const duLieu = Object.fromEntries(new FormData(e.target).entries());
    if (modal.type === 'them') await API.post('/admin_api.php?action=them_san_pham', duLieu);
    else if (modal.type === 'sua') await API.post('/admin_api.php?action=sua_san_pham', { ...duLieu, ma_san_pham: modal.data.ma_san_pham });
    alert('Lưu thành công!'); setModal(null); taiDuLieu();
  };

  const xoaSanPham = async (ma_sp, ten_sp) => {
    if (window.confirm(`Xóa sản phẩm "${ten_sp}"?`)) {
      await API.post('/admin_api.php?action=xoa_san_pham', { ma_san_pham: ma_sp }); taiDuLieu();
    }
  };

  const xuLyHang = async (e) => {
    e.preventDefault();
    const ten_hang = e.target.ten_hang.value;
    if (modal.type === 'them_hang') await API.post('/admin_api.php?action=them_hang', { ten_hang });
    else await API.post('/admin_api.php?action=sua_hang', { ten_hang, ma_hang: modal.data.ma_hang });
    setModal(null); taiDuLieu();
  };

  const xoaHang = async (id) => {
    if (window.confirm('Xóa hãng này?')) { await API.post('/admin_api.php?action=xoa_hang', { ma_hang: id }); taiDuLieu(); }
  };

  const xuLyLoai = async (e) => {
    e.preventDefault();
    const ten_loai = e.target.ten_loai.value;
    if (modal.type === 'them_loai') await API.post('/admin_api.php?action=them_loai', { ten_loai });
    else await API.post('/admin_api.php?action=sua_loai', { ten_loai, ma_loai: modal.data.ma_loai });
    setModal(null); taiDuLieu();
  };

  const xoaLoai = async (id) => {
    if (window.confirm('Xóa loại này?')) { await API.post('/admin_api.php?action=xoa_loai', { ma_loai: id }); taiDuLieu(); }
  };

  const xacNhanNhapKho = async (e) => {
    e.preventDefault();
    await API.post('/admin_api.php?action=nhap_kho', { ma_san_pham: nhapKhoData.ma_san_pham, so_luong: Number(nhapKhoData.so_luong) });
    alert('Nhập kho thành công!'); taiDuLieu(); setNhapKhoData({ ma_san_pham: '', so_luong: 1 });
  };

  const capNhatTrangThaiDon = async (maDon, trangThaiMoi) => {
    if (!window.confirm(`Chuyển đơn #${maDon} sang trạng thái này?`)) return;
    await API.post('/orders-update.php', { id: maDon, status: trangThaiMoi }); taiDuLieu();
  };

  const mapTrangThai = {
    cho_xac_nhan: { ten: 'Chờ xử lý', mau: '#d97706', bg: '#fef3c7' },
    da_xac_nhan: { ten: 'Đã xác nhận', mau: '#2563eb', bg: '#dbeafe' },
    dang_giao: { ten: 'Đang giao', mau: '#7c3aed', bg: '#ede9fe' },
    hoan_thanh: { ten: 'Hoàn thành', mau: '#059669', bg: '#d1fae5' },
    da_huy: { ten: 'Đã hủy', mau: '#dc2626', bg: '#fee2e2' }
  };

  return (
    <div className="admin-layout">
      <div className="admin-sidebar">
        <h2 style={{ textAlign: 'center', color: '#fff', fontSize: '22px', fontWeight: '900', marginBottom: '5px' }}><span style={{ color: 'var(--primary)' }}>Việt</span>Phone</h2>
        <p style={{ fontSize: '10px', color: '#94a3b8', textAlign: 'center', marginBottom: '20px', letterSpacing: '2px' }}>HỆ THỐNG QUẢN LÝ</p>
        <Link to="/" className="btn-ve-shop">← Về trang bán hàng</Link>
        <ul>
          <li className={tab === 'tong-quan' ? 'active' : ''} onClick={() => datTab('tong-quan')}>📊 Tổng quan</li>
          <li className={tab === 'san-pham' ? 'active' : ''} onClick={() => datTab('san-pham')}>📱 Quản lý điện thoại</li>
          <li className={tab === 'hang' ? 'active' : ''} onClick={() => datTab('hang')}>🏷️ Hãng điện thoại</li>
          <li className={tab === 'loai' ? 'active' : ''} onClick={() => datTab('loai')}>📂 Loại điện thoại</li>
          <li className={tab === 'don-hang' ? 'active' : ''} onClick={() => datTab('don-hang')}>📋 Đơn hàng</li>
          <li className={tab === 'khach' ? 'active' : ''} onClick={() => datTab('khach')}>👥 Khách hàng</li>
          <li className={tab === 'nhap-kho' ? 'active' : ''} onClick={() => datTab('nhap-kho')}>📥 Nhập kho</li>
          <li className={tab === 'kho' ? 'active' : ''} onClick={() => datTab('kho')}>📦 Quản lý kho</li>
          <li className={tab === 'lich-su-kho' ? 'active' : ''} onClick={() => datTab('lich-su-kho')}>🕒 Lịch sử kho</li>
          <li className={tab === 'thong-ke' ? 'active' : ''} onClick={() => datTab('thong-ke')}>📈 Thống kê doanh thu</li>
        </ul>
      </div>

      <div className="admin-content">
        {tab === 'tong-quan' && (
          <div>
            <h1>Tổng quan cửa hàng</h1>
            <div className="admin-welcome">
              <div><p style={{ fontSize: '12px', letterSpacing: '1px', marginBottom: '5px' }}>BẢNG ĐIỀU KHIỂN</p><h2>Chào mừng trở lại, Quản trị Việt Phone!</h2></div>
            </div>
            <div className="cards-grid">
              <div className="card-doanh-thu"><div className="icon-box">📱</div><div><p>Tổng điện thoại</p><h3>{sanPham.length}</h3></div></div>
              <div className="card-khach"><div className="icon-box">👥</div><div><p>Khách hàng</p><h3>{data.tong_khach}</h3></div></div>
              <div className="card-don-hang"><div className="icon-box">📋</div><div><p>Đơn hàng</p><h3>{data.don_moi}</h3></div></div>
              <div className="card-canh-bao"><div className="icon-box">💰</div><div><p>Doanh thu</p><h3 style={{ color: '#10b981' }}>{dinhDangTien(data.doanh_thu)}</h3></div></div>
            </div>
          </div>
        )}

        {tab === 'san-pham' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h1>Quản lý điện thoại</h1>
              <button onClick={() => setModal({ type: 'them', data: {} })} style={{ background: '#2563eb', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>+ Thêm sản phẩm</button>
            </div>
            <table className="admin-table">
              <thead><tr><th>Ảnh</th><th>Tên sản phẩm</th><th>Giá bán</th><th>Thao tác</th></tr></thead>
              <tbody>
                {sanPham.map(sp => (
                  <tr key={sp.ma_san_pham}>
                    <td><img src={sp.hinh_anh} width="40" style={{ objectFit: 'contain' }}/></td><td>{sp.ten_san_pham}</td>
                    <td style={{ color: 'var(--red)', fontWeight: 'bold' }}>{dinhDangTien(sp.gia)}</td>
                    <td>
                      <button className="btn-nhap" style={{ background: '#eab308', color: '#000' }} onClick={() => setModal({ type: 'sua', data: sp })}>Sửa</button>
                      <button className="btn-xoa" onClick={() => xoaSanPham(sp.ma_san_pham, sp.ten_san_pham)}>Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'hang' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h1>Quản lý hãng điện thoại</h1>
              <button onClick={() => setModal({ type: 'them_hang' })} style={{ background: '#2563eb', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>+ Thêm hãng</button>
            </div>
            <table className="admin-table">
              <thead><tr><th>Mã</th><th>Tên hãng</th><th>Thao tác</th></tr></thead>
              <tbody>
                {hangList.map(h => (
                  <tr key={h.ma_hang}>
                    <td>{h.ma_hang}</td><td><b>{h.ten_hang}</b></td>
                    <td>
                      <button className="btn-nhap" style={{ background: '#eab308', color: '#000' }} onClick={() => setModal({ type: 'sua_hang', data: h })}>Sửa</button>
                      <button className="btn-xoa" onClick={() => xoaHang(h.ma_hang)}>Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'loai' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h1>Quản lý loại điện thoại</h1>
              <button onClick={() => setModal({ type: 'them_loai' })} style={{ background: '#2563eb', color: '#fff', padding: '10px 20px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>+ Thêm loại</button>
            </div>
            <table className="admin-table">
              <thead><tr><th>Mã</th><th>Tên loại</th><th>Thao tác</th></tr></thead>
              <tbody>
                {loaiList.map(l => (
                  <tr key={l.ma_loai}>
                    <td>{l.ma_loai}</td><td><b>{l.ten_loai}</b></td>
                    <td>
                      <button className="btn-nhap" style={{ background: '#eab308', color: '#000' }} onClick={() => setModal({ type: 'sua_loai', data: l })}>Sửa</button>
                      <button className="btn-xoa" onClick={() => xoaLoai(l.ma_loai)}>Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'don-hang' && (
          <div>
            <h1>Quản lý đơn hàng</h1>
            <table className="admin-table">
              <thead><tr><th>Mã</th><th>Khách</th><th>Tổng tiền</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
              <tbody>
                {donHang.map(don => (
                  <tr key={don.ma_don_hang}>
                    <td><b>#{don.ma_don_hang}</b></td>
                    <td>{don.ten_khach_hang}<br/><span style={{fontSize:'12px', color:'#666'}}>{don.so_dien_thoai}</span></td>
                    <td style={{ color: 'var(--red)', fontWeight: 'bold' }}>{dinhDangTien(don.tong_tien)}</td>
                    <td><span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', color: mapTrangThai[don.trang_thai]?.mau, background: mapTrangThai[don.trang_thai]?.bg }}>{mapTrangThai[don.trang_thai]?.ten}</span></td>
                    <td>
                      {don.trang_thai === 'cho_xac_nhan' && <><button className="btn-xac-nhan" onClick={() => capNhatTrangThaiDon(don.ma_don_hang, 'da_xac_nhan')}>Xác nhận</button><button className="btn-huy" onClick={() => capNhatTrangThaiDon(don.ma_don_hang, 'da_huy')}>Hủy</button></>}
                      {don.trang_thai === 'da_xac_nhan' && <button className="btn-giao-hang" onClick={() => capNhatTrangThaiDon(don.ma_don_hang, 'dang_giao')}>Giao</button>}
                      {don.trang_thai === 'dang_giao' && <button className="btn-hoan-thanh" onClick={() => capNhatTrangThaiDon(don.ma_don_hang, 'hoan_thanh')}>Xong</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'khach' && (
          <div>
            <h1>Danh sách khách hàng</h1>
            <table className="admin-table">
              <thead><tr><th>Họ tên</th><th>SĐT</th><th>Số đơn</th><th>Tổng chi</th></tr></thead>
              <tbody>{khachHang.map((kh, i) => <tr key={i}><td>{kh.ten_khach_hang}</td><td>{kh.so_dien_thoai}</td><td>{kh.so_don}</td><td style={{ color: 'var(--red)' }}>{dinhDangTien(kh.tong_chi)}</td></tr>)}</tbody>
            </table>
          </div>
        )}

        {tab === 'nhap-kho' && (
          <div>
            <h1>Nhập kho</h1>
            <form onSubmit={xacNhanNhapKho} className="form-nhap-kho" style={{ maxWidth: '500px' }}>
              <label>Chọn sản phẩm:</label>
              <select value={nhapKhoData.ma_san_pham} onChange={e => setNhapKhoData({...nhapKhoData, ma_san_pham: e.target.value})} required>
                <option value="">-- Chọn --</option>{sanPham.map(sp => <option key={sp.ma_san_pham} value={sp.ma_san_pham}>{sp.ten_san_pham}</option>)}
              </select>
              <label>Số lượng nhập:</label>
              <input type="number" min="1" value={nhapKhoData.so_luong} onChange={e => setNhapKhoData({...nhapKhoData, so_luong: e.target.value})} required />
              <button type="submit">Xác nhận nhập kho</button>
            </form>
          </div>
        )}

        {tab === 'kho' && (
          <div>
            <h1>Quản lý Kho hàng</h1>
            <table className="admin-table">
              <thead><tr><th>Ảnh</th><th>Tên sản phẩm</th><th>Tồn kho</th><th>Thao tác</th></tr></thead>
              <tbody>
                {sanPham.map(sp => (
                  <tr key={sp.ma_san_pham}>
                    <td><img src={sp.hinh_anh} width="40" style={{ objectFit: 'contain' }}/></td><td>{sp.ten_san_pham}</td>
                    <td><span className={sp.so_luong_ton <= 5 ? 'text-canh-bao' : ''} style={{ fontSize: '16px', fontWeight: 'bold' }}>{sp.so_luong_ton}</span></td>
                    <td>
                      <button className="btn-xem" onClick={() => setModal({ type: 'xem', data: sp })}>Chi tiết</button>
                      <button className="btn-nhap" style={{ background: '#eab308', color: '#000' }} onClick={() => setModal({ type: 'sua', data: sp })}>Sửa</button>
                      <button className="btn-xoa" onClick={() => xoaSanPham(sp.ma_san_pham, sp.ten_san_pham)}>Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'lich-su-kho' && (
          <div>
            <h1>Lịch sử kho</h1>
            <table className="admin-table">
              <thead><tr><th>Thời gian</th><th>Sản phẩm</th><th>Loại giao dịch</th><th>Số lượng</th><th>Thao tác</th></tr></thead>
              <tbody>
                {lichSuKho.map(ls => (
                  <tr key={ls.ma_lich_su}>
                    <td>{dinhDangNgay(ls.ngay_tao)}</td>
                    <td>{ls.ten_san_pham}</td>
                    <td><span style={{ color: ls.loai_giao_dich === 'nhap_kho' ? '#10b981' : '#dc2626', fontWeight: 'bold' }}>{ls.loai_giao_dich}</span></td>
                    <td><b>{ls.so_luong}</b></td>
                    <td>
                      <button className="btn-xem" onClick={() => {
                        const sp = sanPham.find(p => p.ma_san_pham === ls.ma_san_pham);
                        if (sp) setModal({ type: 'xem', data: sp });
                      }}>Xem SP</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'thong-ke' && (
          <div>
            <h1>Thống kê doanh thu</h1>
            <div className="cards-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div className="card-canh-bao"><div className="icon-box">💵</div><div><p>Doanh thu</p><h3>{dinhDangTien(data.doanh_thu)}</h3></div></div>
              <div className="card-don-hang"><div className="icon-box">🧾</div><div><p>Đơn hoàn thành</p><h3>{data.don_moi}</h3></div></div>
            </div>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay">
          <div className="modal-content-box">
            
            {modal.type === 'xem' && (
              <div>
                <h2>Chi Tiết Sản Phẩm</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <img src={modal.data.hinh_anh} alt="" style={{ width: '120px', margin: '0 auto', objectFit: 'contain' }} />
                  <p><b>Tên:</b> {modal.data.ten_san_pham}</p>
                  <p><b>Hãng:</b> {modal.data.thuong_hieu}</p>
                  <p><b>Giá nhập:</b> <span style={{ color: '#059669', fontWeight: 'bold' }}>{dinhDangTien(modal.data.gia_nhap || 0)}</span></p>
                  <p><b>Giá bán:</b> <span style={{ color: 'var(--red)', fontWeight: 'bold' }}>{dinhDangTien(modal.data.gia)}</span></p>
                  <p><b>Tồn kho:</b> {modal.data.so_luong_ton}</p>
                  <hr />
                  <p><b>Màn hình:</b> {modal.data.man_hinh || 'Đang cập nhật'}</p>
                  <p><b>RAM:</b> {modal.data.ram || 'Đang cập nhật'}</p>
                  <p><b>Bộ nhớ:</b> {modal.data.bo_nho || 'Đang cập nhật'}</p>
                </div>
                <button className="btn-huy-modal" onClick={() => setModal(null)} style={{ width: '100%', marginTop: '20px' }}>Đóng</button>
              </div>
            )}

            {(modal.type === 'them_hang' || modal.type === 'sua_hang') && (
              <div>
                <h2>{modal.type === 'them_hang' ? 'Thêm Hãng' : 'Sửa Hãng'}</h2>
                <form onSubmit={xuLyHang}>
                  <label>Tên hãng:</label>
                  <input name="ten_hang" defaultValue={modal.data?.ten_hang} placeholder="VD: Apple, Samsung..." required autoFocus />
                  <div className="btn-group" style={{ marginTop: '20px' }}>
                    <button type="button" className="btn-huy-modal" onClick={() => setModal(null)}>Hủy</button>
                    <button type="submit" className="btn-luu-modal">Lưu</button>
                  </div>
                </form>
              </div>
            )}

            {(modal.type === 'them_loai' || modal.type === 'sua_loai') && (
              <div>
                <h2>{modal.type === 'them_loai' ? 'Thêm Loại' : 'Sửa Loại'}</h2>
                <form onSubmit={xuLyLoai}>
                  <label>Tên loại:</label>
                  <input name="ten_loai" defaultValue={modal.data?.ten_loai} placeholder="VD: Điện thoại thông minh..." required autoFocus />
                  <div className="btn-group" style={{ marginTop: '20px' }}>
                    <button type="button" className="btn-huy-modal" onClick={() => setModal(null)}>Hủy</button>
                    <button type="submit" className="btn-luu-modal">Lưu</button>
                  </div>
                </form>
              </div>
            )}

            {(modal.type === 'them' || modal.type === 'sua') && (
              <div>
                <h2>{modal.type === 'them' ? 'Thêm Sản Phẩm' : 'Chỉnh Sửa Sản Phẩm'}</h2>
                <form onSubmit={luuSanPham}>
                  <label>Tên sản phẩm:</label>
                  <input name="ten_san_pham" defaultValue={modal.data.ten_san_pham} required />
                  <label>Giá bán (VNĐ):</label>
                  <input name="gia" type="number" defaultValue={modal.data.gia} required />
                  <label>Giá nhập (VNĐ):</label>
                  <input name="gia_nhap" type="number" defaultValue={modal.data.gia_nhap || 0} required />
                  <label>Số lượng tồn kho:</label>
                  <input name="so_luong_ton" type="number" defaultValue={modal.data.so_luong_ton} required />
                  {modal.type === 'them' && (
                    <>
                      <label>Link ảnh:</label>
                      <input name="hinh_anh" placeholder="/ten-anh.jpg" required />
                      <label>Hãng:</label>
                      <input name="thuong_hieu" placeholder="Apple, Samsung..." required />
                      <label>Màn hình:</label>
                      <input name="man_hinh" />
                      <label>RAM:</label>
                      <input name="ram" />
                      <label>Bộ nhớ:</label>
                      <input name="bo_nho" />
                    </>
                  )}
                  <div className="btn-group" style={{ marginTop: '20px' }}>
                    <button type="button" className="btn-huy-modal" onClick={() => setModal(null)}>Hủy</button>
                    <button type="submit" className="btn-luu-modal">Lưu</button>
                  </div>
                </form>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}