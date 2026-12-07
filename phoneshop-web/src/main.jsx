import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { NhaCungCapGioHang } from './context/GioHangContext';
import { NhaCungCapSoSanh } from './context/SoSanhContext';
import { NhaCungCapNguoiDung } from './context/NguoiDungContext'; 
import ThanhDieuHuong from './components/ThanhDieuHuong';
import ChanTrang from './components/ChanTrang';
import TrangChu from './pages/TrangChu';
import ChiTietSanPham from './pages/ChiTietSanPham';
import GioHang from './pages/GioHang';
import BaoHanh from './pages/BaoHanh';
import SoSanh from './pages/SoSanh';
import QuanLyDonHang from './pages/QuanLyDonHang';
import Admin from './pages/Admin';
import DienThoai from './pages/DienThoai';
import DangNhapDangKy from './pages/DangNhapDangKy';
import TrangThaiDonHang from './pages/TrangThaiDonHang';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <NhaCungCapNguoiDung>
      <NhaCungCapGioHang>
        <NhaCungCapSoSanh>
          <ThanhDieuHuong />
          <Routes>
            <Route path="/" element={<TrangChu />} />
            <Route path="/dang-nhap" element={<DangNhapDangKy />} />
            <Route path="/dien-thoai" element={<DienThoai />} />
            <Route path="/san-pham/:maSanPham" element={<ChiTietSanPham />} />
            <Route path="/gio-hang" element={<GioHang />} />
            <Route path="/bao-hanh" element={<BaoHanh />} />
            <Route path="/so-sanh" element={<SoSanh />} />
            <Route path="/quan-ly-don-hang" element={<QuanLyDonHang />} />
            <Route path="/trang-thai-don-hang" element={<TrangThaiDonHang />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
          <ChanTrang />
        </NhaCungCapSoSanh>
      </NhaCungCapGioHang>
    </NhaCungCapNguoiDung>
  </BrowserRouter>
);