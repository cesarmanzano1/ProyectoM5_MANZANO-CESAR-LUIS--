// src/componets/header.tsx
import { useEffect, useRef, useState, type JSX } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import admiImg from "../assets/admi.png";
import carritoImg from "../assets/carrito.png";
import cerrarSesionImg from "../assets/cerrar-sesion.png";
import hogarImg from "../assets/hogar.png";
import letraImg from "../assets/letra.png";
import logoImg from "../assets/logo.png";
import luna from "../assets/luna.png";
import misComprasImg from "../assets/mis_compras.png";
import productoImg from "../assets/producto.png";
import sol from "../assets/sol.png";
import { useAuth } from "../contexts/auth/useAuth";
import { useCart } from "../contexts/carrito/usecarrito";
import { useFavorites } from "../contexts/favorites/useFavorites";
import { useTheme } from "../contexts/theme/useTheme";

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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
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
        setMobileNavOpen(false);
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
    `flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-all ${
      isActive
        ? "bg-[#facc15] text-slate-950 shadow-sm"
        : "text-white/90 hover:bg-white/10 hover:text-white"
    }`;

  const mobileNavClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all ${
      isActive
        ? "bg-[#facc15] text-slate-950 shadow-xs"
        : "text-white/90 hover:bg-white/10 hover:text-white"
    }`;

  const handleLogout = async () => {
    setMenuOpen(false);
    setMobileNavOpen(false);
    await logout();
    navigate("/");
  };

  const userDisplayName =
    user?.displayName || user?.email.split("@")[0] || "Usuario";

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#071d3d] px-3 py-2.5 text-white shadow-md sm:px-6 sm:py-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4">
        {/* Izquierda: Hamburguesa (móvil) + Logo */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-5">
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-expanded={mobileNavOpen}
            aria-label={mobileNavOpen ? "Cerrar menú" : "Abrir menú"}
            className="flex h-10 w-10 shrink-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 md:hidden"
          >
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-transform duration-200 ${
                mobileNavOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-opacity duration-200 ${
                mobileNavOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 rounded-full bg-white transition-transform duration-200 ${
                mobileNavOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>

          <NavLink
            to="/"
            onClick={() => setMobileNavOpen(false)}
            className="flex shrink-0 items-center gap-2"
          >
            <img
              src={logoImg}
              alt="Logo"
              className="h-9 w-auto object-contain sm:h-10"
            />
            <img
              src={letraImg}
              alt="Supermercado Pague Menos"
              className="hidden h-7 w-auto object-contain sm:block lg:h-8"
            />
          </NavLink>

          {/* Navegación Desktop */}
          <nav className="hidden items-center gap-2 md:flex">
            <NavLink to="/" end className={navClass}>
              {({ isActive }) => (
                <>
                  <img
                    src={hogarImg}
                    alt=""
                    className={`h-4 w-4 object-contain ${
                      isActive ? "brightness-0" : ""
                    }`}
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
                    className={`h-4 w-4 object-contain ${
                      isActive ? "brightness-0" : ""
                    }`}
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
                    className={`h-4 w-4 object-contain ${
                      isActive ? "brightness-0" : ""
                    }`}
                  />
                  <span>Carrito</span>
                </>
              )}
            </NavLink>

            {isAdmin && (
              <NavLink to="/admin" className={navClass}>
                {({ isActive }) => (
                  <>
                    <img
                      src={admiImg}
                      alt=""
                      className={`h-4 w-4 object-contain ${
                        isActive ? "brightness-0" : ""
                      }`}
                    />
                    <span>Admin</span>
                  </>
                )}
              </NavLink>
            )}
          </nav>
        </div>

        {/* Derecha: Carrito + Usuario + Tema */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrito (${totalItems} productos)`}
            className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-white/20 sm:gap-2 sm:px-4"
          >
            <img
              src={carritoImg}
              alt=""
              className="h-5 w-5 object-contain"
            />
            <span className="hidden sm:inline">Carrito</span>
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
                className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 text-sm font-bold text-white transition-colors hover:bg-white/20 sm:gap-2 sm:px-4 sm:py-2"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#facc15] text-xs font-extrabold text-slate-950">
                  {userDisplayName.charAt(0).toUpperCase()}
                </span>
                <span className="hidden max-w-28 truncate sm:inline">
                  {userDisplayName}
                </span>
                <span className="text-xs opacity-80">
                  {menuOpen ? "▴" : "▾"}
                </span>
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="fixed right-3 top-16 z-50 w-64 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--text)] shadow-2xl sm:absolute sm:right-0 sm:top-auto sm:mt-2 sm:w-60"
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
              onClick={() => setMobileNavOpen(false)}
              className="whitespace-nowrap rounded-full bg-[#0077cc] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0066b3] sm:px-4 sm:text-sm"
            >
              Ingresar
            </NavLink>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#0077cc] p-2 text-white shadow-sm transition-colors hover:bg-[#0066b3] sm:h-10 sm:w-10"
          >
            <img
              src={isDark ? luna : sol}
              alt={isDark ? "Modo claro" : "Modo oscuro"}
              className="h-5 w-5 object-contain"
            />
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil (hamburguesa) */}
      {mobileNavOpen && (
        <nav
          aria-label="Navegación móvil"
          className="mt-3 flex flex-col gap-1.5 border-t border-white/10 pt-3 md:hidden"
        >
          <NavLink
            to="/"
            end
            onClick={() => setMobileNavOpen(false)}
            className={mobileNavClass}
          >
            {({ isActive }) => (
              <>
                <img
                  src={hogarImg}
                  alt=""
                  className={`h-4 w-4 object-contain ${
                    isActive ? "brightness-0" : ""
                  }`}
                />
                <span>Inicio</span>
              </>
            )}
          </NavLink>

          <NavLink
            to="/products"
            onClick={() => setMobileNavOpen(false)}
            className={mobileNavClass}
          >
            {({ isActive }) => (
              <>
                <img
                  src={productoImg}
                  alt=""
                  className={`h-4 w-4 object-contain ${
                    isActive ? "brightness-0" : ""
                  }`}
                />
                <span>Productos</span>
              </>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            onClick={() => setMobileNavOpen(false)}
            className={mobileNavClass}
          >
            {({ isActive }) => (
              <>
                <img
                  src={carritoImg}
                  alt=""
                  className={`h-4 w-4 object-contain ${
                    isActive ? "brightness-0" : ""
                  }`}
                />
                <span>Carrito</span>
              </>
            )}
          </NavLink>

          {isAdmin && (
            <NavLink
              to="/admin"
              onClick={() => setMobileNavOpen(false)}
              className={mobileNavClass}
            >
              {({ isActive }) => (
                <>
                  <img
                    src={admiImg}
                    alt=""
                    className={`h-4 w-4 object-contain ${
                      isActive ? "brightness-0" : ""
                    }`}
                  />
                  <span>Admin</span>
                </>
              )}
            </NavLink>
          )}
        </nav>
      )}
    </header>
  );
}