import { createContext, useContext, useState } from 'react';
const SoSanhContext = createContext();
export const dungSoSanh = () => useContext(SoSanhContext);

export function NhaCungCapSoSanh({ children }) {
  const [danhSachMa, datDanhSachMa] = useState([]);
  const batTatSoSanh = (ma) => {
    datDanhSachMa(cu => {
      if (cu.includes(ma)) return cu.filter(x => x !== ma);
      if (cu.length >= 3) return cu;
      return [...cu, ma];
    });
  };
  return <SoSanhContext.Provider value={{ danhSachMa, batTatSoSanh, xoaTatCa: () => datDanhSachMa([]) }}>{children}</SoSanhContext.Provider>;
}