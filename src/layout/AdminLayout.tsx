
//src/layout/AdminLayout.tsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "../componets/admin/AdminSidebar";
import admiImg from "../assets/admi_azul.png";

export const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-transparent text-[var(--text)]">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="min-w-0 flex-1 bg-transparent p-4 sm:p-6">
        {/* Barra superior móvil para desplegar el sidebar del admin */}
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-2.5 shadow-xs md:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0066cc] px-3.5 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#0052a3]"
          >
            <span>☰</span>
            <span>Menú Admin</span>
          </button>

          <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)]">
            <img src={admiImg} alt="" className="h-4 w-4 object-contain" />
            Panel de gestión
          </span>
        </div>

        <Outlet />
      </main>
    </div>
  );
};
// import { Outlet } from "react-router-dom";
// import { AdminSidebar } from "../componets/admin/AdminSidebar";

// export const AdminLayout = () => {
//   return (
//     <div className="flex min-h-screen bg-transparent text-[var(--text)]">
//       <AdminSidebar />
//       <main className="flex-1 bg-transparent p-4 sm:p-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// };