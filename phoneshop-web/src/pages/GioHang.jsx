import { useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react'; // Thư viện tạo mã QR
import { API, dinhDangTien } from '../api';
import { dungGioHang } from '../context/GioHangContext';
import './GioHang.css';

export default function GioHang() {
  const { gioHang, xoaKhoiGio, capNhatSoLuong, tongTien, xoaTatCa } = dungGioHang();
  const [thongTin, datThongTin] = useState({ 
    ho_ten: '', so_dien_thoai: '', email: '', dia_chi: '', ghi_chu: '', phuong_thuc_tt: 'COD' 
  });
  
  const [thongBao, datThongBao] = useState('');
  const [donHangThanhCong, datDonHangThanhCong] = useState(null); // Lưu thông tin đơn hàng để hiện QR

  const datHang = async (e) => {
    e.preventDefault();
    if (gioHang.length === 0) return datThongBao('❌ Giỏ hàng đang trống!');
    
    try {
      const kq = await API.post('/orders.php', {
        customer_name: thongTin.ho_ten, 
        phone: thongTin.so_dien_thoai, 
        email: thongTin.email,
        address: thongTin.dia_chi, 
        note: thongTin.ghi_chu, 
        payment_method: thongTin.phuong_thuc_tt,
        items: gioHang.map(sp => ({ 
          id: sp.ma_san_pham, 
          name: sp.ten_san_pham, 
          price: sp.gia, 
          quantity: sp.so_luong 
        }))
      });
      
      // Lưu thông tin đơn hàng để hiển thị Modal thanh toán
      datDonHangThanhCong({
        ma_don: kq.data.order_id,
        tong_tien: kq.data.total,
        phuong_thuc: thongTin.phuong_thuc_tt
      });
      
      xoaTatCa(); // Xóa giỏ hàng
      datThongTin({ ho_ten: '', so_dien_thoai: '', email: '', dia_chi: '', ghi_chu: '', phuong_thuc_tt: 'COD' }); // Reset form
    } catch (loi) {
      datThongBao('❌ Lỗi đặt hàng! Vui lòng thử lại.');
    }
  };

  // Hàm đóng Modal
  const dongModal = () => datDonHangThanhCong(null);

  return (
    <div className="container gio-hang-container">
      <h1>🛒 Giỏ hàng của bạn</h1>
      
      {gioHang.length === 0 && !donHangThanhCong && <p>Chưa có sản phẩm nào trong giỏ hàng. <Link to="/">Tiếp tục mua sắm</Link></p>}
      
      {gioHang.length > 0 && (
        <div className="gio-hang-layout">
          {/* DANH SÁCH SẢN PHẨM */}
          <div className="danh-sach-gio-hang">
            {gioHang.map((sp) => (
              <div key={sp.ma_san_pham} className="dong-gio-hang">
                <img src={sp.hinh_anh} alt={sp.ten_san_pham} />
                <div className="thong-tin-sp">
                  <h3>{sp.ten_san_pham}</h3>
                  <p className="gia">{dinhDangTien(sp.gia)}</p>
                </div>
                <div className="so-luong">
                  <button onClick={() => capNhatSoLuong(sp.ma_san_pham, sp.so_luong - 1)}>-</button>
                  <input type="number" min="1" value={sp.so_luong} readOnly />
                  <button onClick={() => capNhatSoLuong(sp.ma_san_pham, sp.so_luong + 1)}>+</button>
                </div>
                <div className="thanh-tien">{dinhDangTien(sp.gia * sp.so_luong)}</div>
                <button className="btn-xoa" onClick={() => xoaKhoiGio(sp.ma_san_pham)}>Xóa</button>
              </div>
            ))}
          </div>

          {/* FORM THANH TOÁN */}
          <div className="form-thanh-toan">
            <h2>Thông tin thanh toán</h2>
            <form onSubmit={datHang}>
              <input required placeholder="Họ và tên" value={thongTin.ho_ten} onChange={e => datThongTin({...thongTin, ho_ten: e.target.value})} />
              <input required placeholder="Số điện thoại" value={thongTin.so_dien_thoai} onChange={e => datThongTin({...thongTin, so_dien_thoai: e.target.value})} />
              <input placeholder="Email (không bắt buộc)" value={thongTin.email} onChange={e => datThongTin({...thongTin, email: e.target.value})} />
              <textarea required placeholder="Địa chỉ giao hàng" value={thongTin.dia_chi} onChange={e => datThongTin({...thongTin, dia_chi: e.target.value})} />
              
              <h3>Phương thức thanh toán</h3>
              <div className="phuong-thuc-tt">
                <label>
                  <input type="radio" name="tt" value="COD" checked={thongTin.phuong_thuc_tt === 'COD'} onChange={e => datThongTin({...thongTin, phuong_thuc_tt: e.target.value})} />
                  Thanh toán khi nhận hàng (COD)
                </label>
              </div>

              <div className="tong-tien-box">
                <span>Tổng cộng:</span>
                <span className="so-tien">{dinhDangTien(tongTien)}</span>
              </div>

              <button type="submit" className="btn-dat-hang">XÁC NHẬN ĐẶT HÀNG</button>
            </form>
            {thongBao && <p className="thong-bao-loi">{thongBao}</p>}
          </div>
        </div>
      )}

      {/* MODAL HIỆN MÃ QR SAU KHI ĐẶT HÀNG */}
      {donHangThanhCong && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>🎉 Đặt hàng thành công!</h2>
            <p>Mã đơn hàng của bạn: <b>#{donHangThanhCong.ma_don}</b></p>
            <p>Tổng thanh toán: <b style={{ color: 'var(--red)' }}>{dinhDangTien(donHangThanhCong.tong_tien)}</b></p>
            
            {donHangThanhCong.phuong_thuc !== 'COD' ? (
              <div className="qr-box">
                <p>Vui lòng quét mã QR dưới đây để thanh toán:</p>
                {/* Nếu chọn BANK thì hiện QR chuyển khoản, MOMO thì hiện QR Momo */}
                <div className="qr-image">
                  <QRCodeSVG 
                    value={donHangThanhCong.phuong_thuc === 'BANK' 
                      ? `Vietcombank|0123456789|VIETPHONE ${donHangThanhCong.ma_don}|${donHangThanhCong.tong_tien}` // Chuỗi tạo QR Bank
                      : `2|99|0123456789|VIETPHONE|0|0|${donHangThanhCong.tong_tien}|VIETPHONE ${donHangThanhCong.ma_don}` // Chuỗi tạo QR Momo
                    } 
                    size={200} 
                  />
                </div>
                <div className="thong-tin-ck">
                  {donHangThanhCong.phuong_thuc === 'BANK' ? (
                    <>
                      <p>Ngân hàng: <b>Vietcombank</b></p>
                      <p>STK: <b>0123456789</b></p>
                      <p>Chủ TK: <b>CONG TY VIETPHONE</b></p>
                    </>
                  ) : (
                    <p>SĐT MoMo: <b>0932.675.479</b></p>
                  )}
                  <p>Nội dung CK: <b>VIETPHONE {donHangThanhCong.ma_don}</b></p>
                </div>
              </div>
            ) : (
              <p className="thong-bao-cod">Bạn sẽ thanh toán khi nhận hàng. Vui lòng chú ý điện thoại để nhận hàng!</p>
            )}

            <button onClick={dongModal} className="btn-dong-modal">Hoàn tất</button>
          </div>
        </div>
      )}
    </div>
  );
}