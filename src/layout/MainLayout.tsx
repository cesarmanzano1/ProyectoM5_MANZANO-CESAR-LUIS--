//src/layout/MainLayout.tsx
import { Outlet } from "react-router-dom";

export function MainLayout() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
      <Outlet />
    </main>
  );
}
// import { Outlet } from "react-router-dom";
// import { Header } from "../componets/header";
// import { FondoOndas } from "../ui/FondoOndas";

// interface MainLayoutProps {
//   onOpenCart?: () => void;
// }

// export function MainLayout({ onOpenCart }: MainLayoutProps) {
//   return (
//     <div className="relative min-h-screen text-[var(--text)]">
//       <FondoOndas />
//       <Header onOpenCart={onOpenCart ?? (() => {})} />
//       <main className="mx-auto max-w-7xl px-6 py-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// }
