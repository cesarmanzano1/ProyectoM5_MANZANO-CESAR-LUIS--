
//src/layout/AdminLayout.tsx
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "../componets/admin/AdminSidebar";

export const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-transparent text-[var(--text)]">
      <AdminSidebar />
      <main className="flex-1 bg-transparent p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
};