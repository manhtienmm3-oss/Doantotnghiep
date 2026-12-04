import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { NhaCungCapGioHang } from './context/GioHangContext';
import { NhaCungCapSoSanh } from './context/SoSanhContext';
import ThanhDieuHuong from './components/ThanhDieuHuong';
import TrangChu from './pages/TrangChu';
import ChiTietSanPham from './pages/ChiTietSanPham';
import GioHang from './pages/GioHang';
import SoSanh from './pages/SoSanh';
import QuanLyDonHang from './pages/QuanLyDonHang';
import './index.css';
import DienThoai from './pages/DienThoai';
import { NhaCungCapNguoiDung } from './context/NguoiDungContext';
import DangNhapDangKy from './pages/DangNhapDangKy';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <NhaCungCapGioHang>
      <NhaCungCapSoSanh>
        <ThanhDieuHuong />
        <Routes>
          <Route path="/" element={<TrangChu />} />
          <Route path="/dang-nhap" element={<DangNhapDangKy />} />
          <Route path="/dien-thoai" element={<DienThoai />} />
          <Route path="/san-pham/:maSanPham" element={<ChiTietSanPham />} />
          <Route path="/gio-hang" element={<GioHang />} />
          <Route path="/so-sanh" element={<SoSanh />} />
          <Route path="/quan-ly-don-hang" element={<QuanLyDonHang />} />
        </Routes>
      </NhaCungCapSoSanh>
    </NhaCungCapGioHang>
  </BrowserRouter>
);