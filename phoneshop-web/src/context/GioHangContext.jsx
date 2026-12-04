import { createContext, useContext, useState, useEffect } from 'react';
const GioHangContext = createContext();
export const dungGioHang = () => useContext(GioHangContext);

export function NhaCungCapGioHang({ children }) {
  const [gioHang, datGioHang] = useState(() => JSON.parse(localStorage.getItem('gio_hang') || '[]'));
  useEffect(() => { localStorage.setItem('gio_hang', JSON.stringify(gioHang)); }, [gioHang]);

  const themVaoGio = (sp, sl = 1) => {
    datGioHang(cu => {
      const daCo = cu.find(x => x.ma_san_pham === sp.ma_san_pham);
      if (daCo) return cu.map(x => x.ma_san_pham === sp.ma_san_pham ? { ...x, so_luong: x.so_luong + sl } : x);
      return [...cu, { ma_san_pham: sp.ma_san_pham, ten_san_pham: sp.ten_san_pham, gia: Number(sp.gia), hinh_anh: sp.hinh_anh, so_luong: sl }];
    });
  };
  const xoaKhoiGio = (ma) => datGioHang(cu => cu.filter(x => x.ma_san_pham !== ma));
  const capNhatSoLuong = (ma, sl) => {
    if (sl < 1) return xoaKhoiGio(ma);
    datGioHang(cu => cu.map(x => x.ma_san_pham === ma ? { ...x, so_luong: sl } : x));
  };
  const xoaTatCa = () => datGioHang([]);
  const tongTien = gioHang.reduce((t, x) => t + x.gia * x.so_luong, 0);
  const tongSoLuong = gioHang.reduce((t, x) => t + x.so_luong, 0);

  return <GioHangContext.Provider value={{ gioHang, themVaoGio, xoaKhoiGio, capNhatSoLuong, xoaTatCa, tongTien, tongSoLuong }}>{children}</GioHangContext.Provider>;
}