//src/componets/header.tsx
import type { JSX } from "react";
import { NavLink } from "react-router-dom";
import carritoImg from "../assets/carrito.png";
import productoImg from "../assets/producto.png";

import hogarImg from "../assets/hogar.png";
import letraImg from "../assets/letra.png";
import logoImg from "../assets/logo.png";
import { useCart } from "../contexts/carrito/usecarrito";
import { useTheme } from "../contexts/theme/useTheme";
import { useFavorites } from "../contexts/favorites/useFavorites";
interface HeaderProps {
  onOpenCart: () => void;
}

export function Header({ onOpenCart }: HeaderProps): JSX.Element {
  const { totalItems } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const { totalFavorites } = useFavorites();

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all ${isActive
      ? "bg-[#facc15] text-slate-950 shadow-sm"
      : "text-white/90 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#071d3d] px-6 py-3 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <NavLink to="/" className="flex items-center gap-2">
            <img src={logoImg} alt="Logo" className="h-11 w-auto object-contain" />
            <img
              src={letraImg}
              alt="Supermercado Pague Menos"
              className="h-9 w-auto object-contain"
            />
          </NavLink>

          <nav className="flex items-center gap-2">
            <NavLink to="/" end className={navClass}>
              {({ isActive }) => (
                <>
                  <img
                    src={hogarImg}
                    alt=""
                    className={`h-4 w-4 object-contain ${isActive ? "brightness-0" : ""}`}
                  />
                  <span>Inicio</span>
                </>
              )}
            </NavLink>

            <NavLink to="/products" className={navClass}>
              {({ isActive }) => (
                <>
                  <img
                    src={productoImg}
                    alt=""
                    className={`h-4 w-4 object-contain ${isActive ? "brightness-0" : ""}`}
                  />
                  <span>Productos</span>
                </>
              )}
            </NavLink>

            <NavLink to="/cart" className={navClass}>
              {({ isActive }) => (
                <>
                  <img
                    src={carritoImg}
                    alt=""
                    className={`h-4 w-4 object-contain ${isActive ? "brightness-0" : ""}`}
                  />
                  <span>Carrito</span>
                </>
              )}
            </NavLink>
            <NavLink to="/favorites" className={navClass}>
              <span>❤️ Favoritos</span>
              {totalFavorites > 0 && (
                <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[11px] font-extrabold text-white">
                  {totalFavorites}
                </span>
              )}
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="flex cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20"
          >
            <img
              src={carritoImg}
              alt="Carrito"
              className="h-5 w-5 object-contain"
            />
            <span>Carrito</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#facc15] px-1.5 text-xs font-extrabold text-slate-950">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0077cc] text-base text-white shadow-sm transition-colors hover:bg-[#0066b3]"
          >
            {isDark ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </header>
  );
}
