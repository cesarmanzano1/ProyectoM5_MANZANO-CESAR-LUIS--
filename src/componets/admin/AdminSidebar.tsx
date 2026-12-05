// src/components/admin/AdminSidebar.tsx
import { NavLink } from "react-router-dom";
import admiImg from "../../assets/admi.png";
import productoImg from "../../assets/producto.png";
import ordenImg from "../../assets/orden.png";

const linkStyle = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
    isActive
      ? "bg-[#0066cc] text-white shadow-xs"
      : "text-[var(--text)] hover:bg-[var(--surface-alt)]/80"
  }`;
export const AdminSidebar = () => {
  return (
    <aside className="w-60 shrink-0 border-r border-[var(--border)] bg-[var(--surface)]/85 p-4 backdrop-blur-xs">
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text)]">
        <img
          src={admiImg}
          alt=""
          className="h-5 w-5 shrink-0 object-contain"
        />
        <span>Administrador</span>
      </h2>

      <nav className="mt-4 flex flex-col gap-2">
        <NavLink to="/admin/products" className={linkStyle}>
          {({ isActive }) => (
            <>
              <img
                src={productoImg}
                alt=""
                className={`h-4 w-4 shrink-0 object-contain ${
                  isActive ? "brightness-0 invert" : ""
                }`}
              />
              <span>Productos</span>
            </>
          )}
        </NavLink>

        <NavLink to="/admin/orders" className={linkStyle}>
          {({ isActive }) => (
            <>
              <img
                src={ordenImg}
                alt=""
                className={`h-4 w-4 shrink-0 object-contain ${
                  isActive ? "brightness-0 invert" : ""
                }`}
              />
              <span>Órdenes</span>
            </>
          )}
        </NavLink>
      </nav>
    </aside>
  );
};