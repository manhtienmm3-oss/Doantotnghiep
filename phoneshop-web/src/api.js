import axios from 'axios';
export const API = axios.create({ baseURL: 'http://localhost/phoneshop-api/api' });
export const dinhDangTien = (soTien) => Number(soTien).toLocaleString('vi-VN') + '₫';
export const dinhDangNgay = (chuoiNgay) => new Date(chuoiNgay).toLocaleString('vi-VN');