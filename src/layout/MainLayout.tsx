//src/layout/MainLayout.tsx
import { Outlet } from "react-router-dom";

export function MainLayout() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
      <Outlet />
    </main>
  );
}
