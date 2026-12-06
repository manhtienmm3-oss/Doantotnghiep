import { useState } from 'react';

export default function BaoHanh() {
  const [soDienThoai, datSoDienThoai] = useState('');
  const [ketQua, datKetQua] = useState(null);
  const [dangTai, datDangTai] = useState(false);

  const traCuuBaoHanh = (e) => {
    e.preventDefault();
    if (!soDienThoai) return;
    
    datDangTai(true);
    setTimeout(() => {
      if (soDienThoai.length < 10) {
        datKetQua({ loi: 'Số điện thoại không hợp lệ. Vui lòng nhập lại!' });
      } else {
        datKetQua({
          ten_khach: 'Nguyễn Văn A',
          ten_may: 'iPhone 16 Pro Max 256GB',
          ngay_mua: '01/12/2025',
          han_bao_hanh: '01/12/2026',
          trang_thai: 'Còn hạn bảo hành',
          imei: '359183920192831'
        });
      }
      datDangTai(false);
    }, 1000);
  };

  return (
    <div className="container" style={{ padding: '40px 15px', marginTop: '20px' }}>
      <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', maxWidth: '600px', margin: '0 auto 40px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '24px', fontWeight: '700', marginBottom: '10px', color: '#333' }}>
          TRA CỨU BẢO HÀNH
        </h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '25px', fontSize: '14px' }}>
          Nhập số điện thoại mua hàng để kiểm tra thời hạn bảo hành thiết bị của bạn.
        </p>

        <form onSubmit={traCuuBaoHanh} style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="Nhập số điện thoại của bạn..." 
            value={soDienThoai}
            onChange={(e) => datSoDienThoai(e.target.value)}
            style={{ flex: 1, padding: '12px 15px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '15px', outline: 'none' }}
          />
          <button 
            type="submit" 
            disabled={dangTai}
            style={{ background: 'var(--primary)', color: '#333', padding: '0 25px', border: 'none', borderRadius: '6px', fontWeight: '700', fontSize: '15px', cursor: 'pointer' }}
          >
            {dangTai ? 'Đang tra...' : 'Tra cứu'}
          </button>
        </form>

        {ketQua && (
          <div style={{ marginTop: '20px', padding: '15px', borderRadius: '6px', background: ketQua.loi ? '#fee2e2' : '#f0fdf4', border: `1px solid ${ketQua.loi ? '#f87171' : '#4ade80'}` }}>
            {ketQua.loi ? (
              <p style={{ color: '#b91c1c', margin: 0, fontWeight: '500' }}>{ketQua.loi}</p>
            ) : (
              <div style={{ fontSize: '14px', color: '#333', lineHeight: '1.6' }}>
                <p style={{ color: '#15803d', fontWeight: '700', marginBottom: '10px', fontSize: '16px' }}>✅ {ketQua.trang_thai}</p>
                <p><b>Khách hàng:</b> {ketQua.ten_khach}</p>
                <p><b>Sản phẩm:</b> {ketQua.ten_may}</p>
                <p><b>IMEI:</b> {ketQua.imei}</p>
                <p><b>Ngày mua:</b> {ketQua.ngay_mua}</p>
                <p><b>Hạn bảo hành:</b> <span style={{ color: 'var(--red)', fontWeight: '700' }}>{ketQua.han_bao_hanh}</span></p>
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '20px', color: '#333', borderBottom: '2px solid var(--primary)', paddingBottom: '10px', display: 'inline-block' }}>
          CHÍNH SÁCH BẢO HÀNH
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '10px' }}>1. Thời hạn bảo hành</h3>
            <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', marginBottom: '15px' }}>
              Tất cả các sản phẩm điện thoại mua tại ViệtPhone đều được bảo hành chính hãng từ 12 đến 24 tháng tùy theo model và nhà sản xuất.
            </p>
            
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '10px' }}>2. Trường hợp được bảo hành</h3>
            <ul style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', paddingLeft: '20px', marginBottom: '15px' }}>
              <li>Máy bị lỗi kỹ thuật do nhà sản xuất.</li>
              <li>Sản phẩm còn trong thời hạn bảo hành.</li>
              <li>Có tem bảo hành và phiếu mua hàng hợp lệ.</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '10px' }}>3. Trường hợp không được bảo hành</h3>
            <ul style={{ color: '#555', fontSize: '14px', lineHeight: '1.6', paddingLeft: '20px', marginBottom: '15px' }}>
              <li>Máy bị rơi vỡ, va đập mạnh, móp méo, cong vênh.</li>
              <li>Máy bị vào nước hoặc ẩm ướt.</li>
              <li>Máy bị tháo dỡ, sửa chữa bởi các trung tâm không được ủy quyền.</li>
              <li>Hết thời hạn bảo hành.</li>
            </ul>

            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '10px' }}>4. Thời gian xử lý</h3>
            <p style={{ color: '#555', fontSize: '14px', lineHeight: '1.6' }}>
              Thời gian xử lý bảo hành từ 3-7 ngày làm việc (không tính Chủ nhật và ngày lễ). Chúng tôi cam kết hỗ trợ máy cho bạn mượn trong thời gian chờ sửa chữa.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}