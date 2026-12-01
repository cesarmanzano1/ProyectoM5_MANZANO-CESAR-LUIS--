//src/layout/MainLayout.tsx
import { Outlet } from "react-router-dom";
import { Header } from "../componets/header";
import { FondoOndas } from "../ui/FondoOndas";

interface MainLayoutProps {
  onOpenCart?: () => void;
}

export function MainLayout({ onOpenCart }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen text-[var(--text)]">
      <FondoOndas />
      <Header onOpenCart={onOpenCart ?? (() => {})} />
      <main className="mx-auto max-w-7xl px-6 py-6">
        <Outlet />
      </main>
    </div>
  );
}
// import { Outlet } from "react-router-dom";
// import { Header } from "../componets/header";
// interface MainLayoutProps {
//   onOpenCart?: () => void;
// }

// export function MainLayout({ onOpenCart }: MainLayoutProps) {
//   return (
//     <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
//       <Header onOpenCart={onOpenCart ?? (() => {})} />
//       <main className="mx-auto max-w-7xl px-6 py-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// }