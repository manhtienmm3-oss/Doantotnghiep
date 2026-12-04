import { createContext, useContext, useState, useEffect } from 'react';
import { API } from '../api';

const NguoiDungContext = createContext();
export const dungNguoiDung = () => useContext(NguoiDungContext);

export function NhaCungCapNguoiDung({ children }) {
  const [nguoiDung, datNguoiDung] = useState(null);

  useEffect(() => {
    const luuTru = localStorage.getItem('nguoi_dung');
    if (luuTru) datNguoiDung(JSON.parse(luuTru));
  }, []);

  const dangNhap = async (email, mat_khau) => {
    const kq = await API.post('/dang-nhap.php', { email, mat_khau });
    if (kq.data.thanh_cong) {
      datNguoiDung(kq.data.nguoi_dung);
      localStorage.setItem('nguoi_dung', JSON.stringify(kq.data.nguoi_dung));
    }
    return kq.data;
  };

  const dangXuat = () => {
    datNguoiDung(null);
    localStorage.removeItem('nguoi_dung');
  };

  return (
    <NguoiDungContext.Provider value={{ nguoiDung, dangNhap, dangXuat }}>
      {children}
    </NguoiDungContext.Provider>
  );
}