import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../api';
import { dungNguoiDung } from '../context/NguoiDungContext';
import './DangNhap.css';

export default function DangNhapDangKy() {
  const [laDangNhap, datLaDangNhap] = useState(true);
  const [form, datForm] = useState({ ho_ten: '', email: '', mat_khau: '' });
  const [loi, datLoi] = useState('');
  
  const { dangNhap } = dungNguoiDung();
  const navigate = useNavigate();

  const xuLySubmit = async (e) => {
    e.preventDefault();
    datLoi('');
    try {
      if (laDangNhap) {
        const kq = await dangNhap(form.email, form.mat_khau);
        if (kq.thanh_cong) navigate('/'); // Đăng nhập xong về trang chủ
        else datLoi(kq.loi);
      } else {
        const kq = await API.post('/dang-ky.php', form);
        if (kq.data.thanh_cong) {
          alert('Đăng ký thành công, vui lòng đăng nhập!');
          datLaDangNhap(true);
        } else datLoi(kq.data.loi);
      }
    } catch (err) {
      datLoi(err.response?.data?.loi || 'Có lỗi xảy ra!');
    }
  };

  return (
    <div className="container" style={{ padding: '60px 15px', display: 'flex', justifyContent: 'center' }}>
      <div className="khung-dang-nhap">
        <h2>{laDangNhap ? 'Đăng Nhập' : 'Đăng Ký Tài Khoản'}</h2>
        {loi && <p className="thong-bao-loi">{loi}</p>}
        
        <form onSubmit={xuLySubmit}>
          {!laDangNhap && (
            <input required placeholder="Họ và tên" value={form.ho_ten} onChange={e => datForm({...form, ho_ten: e.target.value})} />
          )}
          <input required type="email" placeholder="Email" value={form.email} onChange={e => datForm({...form, email: e.target.value})} />
          <input required type="password" placeholder="Mật khẩu" value={form.mat_khau} onChange={e => datForm({...form, mat_khau: e.target.value})} />
          
          <button type="submit" className="btn-dang-nhap">
            {laDangNhap ? 'Đăng Nhập' : 'Đăng Ký'}
          </button>
        </form>

        <p className="chuyen-trang">
          {laDangNhap ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
          <span onClick={() => datLaDangNhap(!laDangNhap)}>
            {laDangNhap ? 'Đăng ký ngay' : 'Đăng nhập'}
          </span>
        </p>
      </div>
    </div>
  );
}