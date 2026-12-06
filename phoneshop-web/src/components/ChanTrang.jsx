import { Link } from 'react-router-dom';
import './ChanTrang.css'; // Nhớ đổi tên file css cho khớp với tên file bạn đang dùng

export default function ChanTrang() {
  // Không gọi Context hay Hook nào ở đây cả, chỉ hiển thị giao diện
  return (
    <footer className="chan-trang">
      <div className="container khung-chua">
        
        {/* CỘT 1: HỆ THỐNG CỬA HÀNG */}
        <div className="cot-thong-tin">
          <h3>HỆ THỐNG CỬA HÀNG</h3>
          <ul className="danh-sach-dia-chi">
            <li>
              <span className="bieu-tuong-gim">📍</span>
              <div>
                <b>CN1:</b> 552 Lạc Long Quân, P5, Q11
              </div>
            </li>
            <li>
              <span className="bieu-tuong-gim">📍</span>
              <div>
                <b>CN2:</b> 246/52 Đường Quảng Hàm, P4, Gò Vấp
              </div>
            </li>
            <li>
              <span className="bieu-tuong-dien-thoai">📞</span>
              <div>
                <b>Hotline:</b> <a href="tel:0932675479" className="so-hotline">0932.675.479</a>
              </div>
            </li>
          </ul>
        </div>

        {/* CỘT 2: THÔNG TIN TRẢ GÓP / BẢO HÀNH */}
        <div className="cot-thong-tin">
          <h3>THÔNG TIN TRẢ GÓP / BẢO HÀNH</h3>
          <ul className="danh-sach-dich-vu">
            <li>
              <div className="hop-bieu-tuong">💳</div>
              <p>Mua trả góp online trả trước 0đ, 0% lãi suất bằng thẻ tín dụng</p>
            </li>
            <li>
              <div className="hop-bieu-tuong">🏦</div>
              <p>Hướng dẫn trả góp tại cửa hàng (MB, FE, HD Bank...)</p>
            </li>
            <li>
              <div className="hop-bieu-tuong">🛡️</div>
              <p>Chính sách bảo hành 8 đổi 1 sản phẩm tại cửa hàng</p>
            </li>
          </ul>
        </div>

        {/* CỘT 3: LIÊN KẾT */}
        <div className="cot-thong-tin">
          <h3>VỀ VIỆTPHONE</h3>
          <ul className="danh-sach-lien-ket">
            <li><Link to="/">Giới thiệu về ViệtPhone</Link></li>
            <li><Link to="/">Liên hệ với chúng tôi</Link></li>
            <li><Link to="/">Mua trả góp</Link></li>
            <li><Link to="/bao-hanh">Chính sách bảo hành - đổi trả</Link></li>
          </ul>
        </div>

        {/* CỘT 4: MẠNG XÃ HỘI */}
        <div className="cot-thong-tin">
          <h3>THEO DÕI CHÚNG TÔI</h3>
          <div className="mang-xa-hoi">
            <a href="#" className="facebook">f</a>
            <a href="#" className="email">✉</a>
            <a href="#" className="youtube">▶</a>
          </div>
        </div>

      </div>
      
      <div className="thanh-ban-quyen">
        <p>© 2026 ViệtPhone. Bản quyền thuộc về ViệtPhone Mobile.</p>
      </div>
    </footer>
  );
}