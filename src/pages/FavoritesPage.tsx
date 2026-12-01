// src/pages/FavoritesPage.tsx
import { Link } from "react-router-dom";
import carritoImg from "../assets/carrito.png";
import escobaImg from "../assets/escoba.png";
import { useCart } from "../contexts/carrito/usecarrito";
import { useFavorites } from "../contexts/favorites/useFavorites";

export function FavoritesPage() {
  const { favorites, totalFavorites, removeFavorite, clearFavorites } =
    useFavorites();
  const { addToCart } = useCart();

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">❤️</span>
          <div>
            <h2 className="text-2xl font-extrabold text-[var(--text)]">
              Mis Favoritos
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Productos que guardaste para comprar más tarde
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#facc15] px-4 py-1.5 text-xs font-extrabold text-slate-950">
            {totalFavorites} {totalFavorites === 1 ? "guardado" : "guardados"}
          </span>

          {favorites.length > 0 && (
            <button
              type="button"
              onClick={clearFavorites}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--text)] hover:border-[var(--primary)]"
            >
              <img
                src={escobaImg}
                alt=""
                className="h-4 w-4 rounded-xs bg-slate-800 p-0.5 object-contain"
              />
              <span>Vaciar favoritos</span>
            </button>
          )}
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-10 text-center">
          <p className="text-4xl">🤍</p>
          <p className="mt-3 text-base font-bold text-[var(--text)]">
            Todavía no tenés productos favoritos
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Tocá el corazón en cualquier producto para guardarlo acá.
          </p>
          <Link
            to="/products"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0066cc] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0052a3]"
          >
            <span>Explorar productos</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map((product) => {
            const isOutOfStock = product.stock <= 0;

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center shadow-xs"
              >
                <div>
                  <div className="relative mb-3 flex h-44 items-center justify-center rounded-xl bg-white p-3">
                    <button
                      type="button"
                      onClick={() => removeFavorite(product.id)}
                      title="Quitar de favoritos"
                      className="absolute top-2 right-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-sm shadow-xs hover:scale-110"
                    >
                      ❤️
                    </button>

                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <h3 className="line-clamp-2 text-sm font-bold text-[var(--text)]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Stock: {product.stock} u.
                  </p>
                </div>

                <div className="mt-3 pt-2">
                  <p className="text-2xl font-extrabold text-[#0066cc] dark:text-[var(--primary)]">
                    ${product.price.toLocaleString("es-AR")}
                  </p>

                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={() => addToCart(product)}
                    className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0066cc] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0052a3] disabled:opacity-50"
                  >
                    {!isOutOfStock && (
                      <img
                        src={carritoImg}
                        alt=""
                        className="h-4 w-4 object-contain"
                      />
                    )}
                    <span>{isOutOfStock ? "Sin stock" : "Agregar"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}