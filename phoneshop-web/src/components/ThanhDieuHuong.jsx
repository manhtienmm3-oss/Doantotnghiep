import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { dungGioHang } from '../context/GioHangContext';
import './ThanhDieuHuong.css';
import { dungNguoiDung } from '../context/NguoiDungContext';

export default function ThanhDieuHuong() {
  const { tongSoLuong } = dungGioHang();
  const [tuKhoa, datTuKhoa] = useState('');
  const navigate = useNavigate();
  const { nguoiDung, dangXuat } = dungNguoiDung();

  const xuLyTimKiem = (e) => {
    e.preventDefault();
    if (tuKhoa.trim()) {
      navigate(`/?tu_khoa=${tuKhoa}`);
    } else {
      navigate(`/`);
    }
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span style={{ color: 'var(--red)' }}>Việt</span>Phone
        </Link>

        <form className="search-bar" onSubmit={xuLyTimKiem}>
          <input 
            type="text" 
            placeholder="Bạn tìm gì..." 
            value={tuKhoa}
            onChange={(e) => datTuKhoa(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
        </form>

        <nav className="nav-menu">
          <NavLink to="/">TRANG CHỦ</NavLink>
          <NavLink to="/dien-thoai">ĐIỆN THOẠI</NavLink>
          <NavLink to="/so-sanh">SO SÁNH</NavLink>
          <NavLink to="/bao-hanh">BẢO HÀNH</NavLink>
          <NavLink to="/trang-thai-don-hang">TRẠNG THÁI</NavLink>
        </nav>
        <div className="khu-vuc-user">
  {nguoiDung ? (
    <div className="user-info">
      <span>Chào, {nguoiDung.ho_ten}</span>
      <button onClick={dangXuat}>Đăng xuất</button>
    </div>
  ) : (
    <Link to="/dang-nhap" className="btn-login">Đăng nhập</Link>
  )}
</div>
        <Link to="/gio-hang" className="btn-cart">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
          <span className="cart-badge">{tongSoLuong}</span>
        </Link>
      </div>
    </header>
  );
}