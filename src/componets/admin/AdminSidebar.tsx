// src/components/admin/AdminSidebar.tsx
import { NavLink } from "react-router-dom";
import admiImg from "../../assets/admi_azul.png";
import productoImg from "../../assets/producto_azul.png";
import ordenImg from "../../assets/orden.png";
import papeleraImg from "../../assets/papelera.png";

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const linkStyle = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
    isActive
      ? "bg-[#0066cc] text-white shadow-xs"
      : "text-[var(--text)] hover:bg-[var(--surface-alt)]/80"
  }`;

export const AdminSidebar = ({ isOpen, onClose }: AdminSidebarProps) => {
  return (
    <>
      {/* Backdrop en móvil cuando está desplegado */}
      {isOpen && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 border-r border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl transition-transform duration-300 ease-in-out md:static md:z-auto md:w-60 md:translate-x-0 md:bg-[var(--surface)]/85 md:shadow-none md:backdrop-blur-xs ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text)]">
            <img
              src={admiImg}
              alt=""
              className="h-5 w-5 shrink-0 object-contain"
            />
            <span>Administrador</span>
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de administración"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] text-sm font-bold text-[var(--text)] hover:bg-[var(--surface-alt)] md:hidden"
          >
            ✕
          </button>
        </div>

        <nav className="mt-4 flex flex-col gap-2">
          <NavLink to="/admin/products" onClick={onClose} className={linkStyle}>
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

          <NavLink to="/admin/orders" onClick={onClose} className={linkStyle}>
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

          <NavLink to="/admin/trash" onClick={onClose} className={linkStyle}>
            {({ isActive }) => (
              <>
                <img
                  src={papeleraImg}
                  alt=""
                  className={`h-4 w-4 shrink-0 object-contain ${
                    isActive ? "brightness-0 invert" : ""
                  }`}
                />
                <span>Papelera</span>
              </>
            )}
          </NavLink>
        </nav>
      </aside>
    </>
  );
};
// import { NavLink } from "react-router-dom";
// import admiImg from "../../assets/admi_azul.png";
// import productoImg from "../../assets/producto_azul.png";
// import ordenImg from "../../assets/orden.png";
// import papeleraImg from "../../assets/papelera.png";

// const linkStyle = ({ isActive }: { isActive: boolean }) =>
//   `flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
//     isActive
//       ? "bg-[#0066cc] text-white shadow-xs"
//       : "text-[var(--text)] hover:bg-[var(--surface-alt)]/80"
//   }`;

// export const AdminSidebar = () => {
//   return (
//     <aside className="w-60 shrink-0 border-r border-[var(--border)] bg-[var(--surface)]/85 p-4 backdrop-blur-xs">
//       <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text)]">
//         <img src={admiImg} alt="" className="h-5 w-5 shrink-0 object-contain" />
//         <span>Administrador</span>
//       </h2>

//       <nav className="mt-4 flex flex-col gap-2">
//         <NavLink to="/admin/products" className={linkStyle}>
//           {({ isActive }) => (
//             <>
//               <img
//                 src={productoImg}
//                 alt=""
//                 className={`h-4 w-4 shrink-0 object-contain ${
//                   isActive ? "brightness-0 invert" : ""
//                 }`}
//               />
//               <span>Productos</span>
//             </>
//           )}
//         </NavLink>

//         <NavLink to="/admin/orders" className={linkStyle}>
//           {({ isActive }) => (
//             <>
//               <img
//                 src={ordenImg}
//                 alt=""
//                 className={`h-4 w-4 shrink-0 object-contain ${
//                   isActive ? "brightness-0 invert" : ""
//                 }`}
//               />
//               <span>Órdenes</span>
//             </>
//           )}
//         </NavLink>

//         <NavLink to="/admin/trash" className={linkStyle}>
//           {({ isActive }) => (
//             <>
//               <img
//                 src={papeleraImg}
//                 alt=""
//                 className={`h-4 w-4 shrink-0 object-contain ${
//                   isActive ? "brightness-0 invert" : ""
//                 }`}
//               />
//               <span>Papelera</span>
//             </>
//           )}
//         </NavLink>
//       </nav>
//     </aside>
//   );
// };