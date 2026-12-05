//src/componets/header.tsx
import { useEffect, useRef, useState, type JSX } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import carritoImg from "../assets/carrito.png";
import productoImg from "../assets/producto.png";
import hogarImg from "../assets/hogar.png";
import letraImg from "../assets/letra.png";
import logoImg from "../assets/logo.png";
import { useCart } from "../contexts/carrito/usecarrito";
import { useTheme } from "../contexts/theme/useTheme";
import { useFavorites } from "../contexts/favorites/useFavorites";
import { useAuth } from "../contexts/auth/useAuth";

import sol from "../assets/sol.png";
import luna from "../assets/luna.png";
import misComprasImg from "../assets/mis_compras.png";
import cerrarSesionImg from "../assets/cerrar-sesion.png";
import admiImg from "../assets/admi.png";

interface HeaderProps {
  onOpenCart: () => void;
}

export function Header({ onOpenCart }: HeaderProps): JSX.Element {
  const { totalItems } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const { totalFavorites } = useFavorites();
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-all ${isActive
      ? "bg-[#facc15] text-slate-950 shadow-sm"
      : "text-white/90 hover:bg-white/10 hover:text-white"
    }`;

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate("/");
  };

  const userDisplayName = user?.displayName || user?.email.split("@")[0] || "Usuario";

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#071d3d] px-6 py-3 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <NavLink to="/" className="flex shrink-0 items-center gap-2">
            <img src={logoImg} alt="Logo" className="h-10 w-auto object-contain" />
            <img
              src={letraImg}
              alt="Supermercado Pague Menos"
              className="h-8 w-auto object-contain"
            />
          </NavLink>

          <nav className="hidden items-center gap-2 md:flex">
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

            {/* Solo visible para el rol admin */}
            {isAdmin && (
              <NavLink to="/admin" className={navClass}>
                {({ isActive }) => (
                  <>
                    <img
                      src={admiImg}
                      alt=""
                      className={`h-4 w-4 object-contain ${isActive ? "brightness-0" : ""}`}
                    />
                    <span>Admin</span>
                  </>
                )}
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20"
          >
            <img src={carritoImg} alt="Carrito" className="h-5 w-5 object-contain" />
            <span>Carrito</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#facc15] px-1.5 text-xs font-extrabold text-slate-950">
              {totalItems}
            </span>
          </button>

          {user ? (
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className="flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#facc15] text-xs font-extrabold text-slate-950">
                  {userDisplayName.charAt(0).toUpperCase()}
                </span>
                <span>{userDisplayName}</span>
                <span className="text-xs opacity-80">{menuOpen ? "▴" : "▾"}</span>
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--text)] shadow-xl"
                >
                  <div className="border-b border-[var(--border)] px-3 py-2">
                    <p className="truncate text-sm font-extrabold text-[var(--text)]">
                      {userDisplayName}
                    </p>
                    {user.email && (
                      <p className="truncate text-xs text-[var(--text-muted)]">
                        {user.email}
                      </p>
                    )}
                  </div>

                  <div className="mt-1 flex flex-col gap-1">
                    <NavLink
                      to="/my-orders"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-bold text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)]"
                    >
                      <span className="flex items-center gap-2.5">
                        <img
                          src={misComprasImg}
                          alt=""
                          className="h-4 w-4 shrink-0 object-contain"
                        />
                        <span>Mis Compras</span>
                      </span>
                    </NavLink>

                    <NavLink
                      to="/favorites"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-bold text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)]"
                    >
                      <span>❤️ Favoritos</span>
                      {totalFavorites > 0 && (
                        <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-extrabold text-white">
                          {totalFavorites}
                        </span>
                      )}
                    </NavLink>
                  </div>

                  <div className="mt-1 border-t border-[var(--border)] pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-bold text-red-500 transition-colors hover:bg-red-500/10"
                    >
                      <img
                        src={cerrarSesionImg}
                        alt=""
                        className="h-4 w-4 shrink-0 object-contain"
                      />
                      <span>Cerrar sesión</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <NavLink
              to="/login"
              className="whitespace-nowrap rounded-full bg-[#0077cc] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#0066b3]"
            >
              Ingresar
            </NavLink>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0077cc] p-2 text-white shadow-sm transition-colors hover:bg-[#0066b3]"
          >
            <img
              src={isDark ? luna : sol}
              alt={isDark ? "Modo claro" : "Modo oscuro"}
              className="h-5 w-5 object-contain"
            />
          </button>
        </div>
      </div>
    </header>
  );
}