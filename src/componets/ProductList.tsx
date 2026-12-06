//src/componets/ProductList.tsx
import { useEffect, useMemo, useState, type JSX } from "react";
import { useSearchParams } from "react-router-dom";
import carritoImg from "../assets/carrito.png";
import cestoImg from "../assets/cesto.png";
import escobaImg from "../assets/escoba.png";
import gaseosasImg from "../assets/gaseosas.png";
import golosinasImg from "../assets/golosinas.png";
import { useCart } from "../contexts/carrito/usecarrito";
import { useFavorites } from "../contexts/favorites/useFavorites";
import { useProducts } from "../contexts/producto/useProducts";
import { EmptyState } from "../feedback/EmptyState";
import { ErrorAlert } from "../feedback/ErrorAlert";
import { LoadingState } from "../feedback/LoadingState";

interface ProductListProps {
  showFilters?: boolean;
  limitItems?: number;
}

type SortOption = "default" | "price-asc" | "price-desc";

const CATEGORY_TABS = [
  { id: "all", label: "Todos", icon: null },
  { id: "gaseosas", label: "Gaseosas", icon: gaseosasImg },
  { id: "golosinas", label: "Golosinas", icon: golosinasImg },
  { id: "mercaderia", label: "Mercadería", icon: cestoImg },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

export function ProductList({
  showFilters = true,
  limitItems,
}: ProductListProps): JSX.Element {
  const { items, addToCart } = useCart();
  const { products, isLoading, error } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isFavorite, toggleFavorite } = useFavorites();

  const initialCategory = searchParams.get("category") ?? "all";
  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);

  // Estados de paginación
  const [pageSize, setPageSize] = useState<number | "all">(20);
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    setSelectedCategory(paramCat ?? "all");
  }, [searchParams]);

  // Reiniciar página al cambiar filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, sortBy, onlyInStock, pageSize]);

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("default");
    setOnlyInStock(false);
    setPageSize(20);
    setCurrentPage(1);
    searchParams.delete("category");
    setSearchParams(searchParams);
  };

  const getQuantityInCart = (productId: string): number => {
    const found = items.find((item) => item.product.id === productId);
    return found ? found.quantity : 0;
  };

  // Filtrar primero productos no eliminados
  const availableProducts = useMemo(
    () => products.filter((p) => !p.isDeleted),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const list = availableProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.categoryId === selectedCategory;

      const matchesSearch =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      const matchesStock = !onlyInStock || product.stock > 0;

      return matchesCategory && matchesSearch && matchesStock;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [availableProducts, selectedCategory, searchQuery, sortBy, onlyInStock]);

  // Cálculo de páginas y productos visibles
  const effectivePageSize =
    pageSize === "all" ? Math.max(1, filteredProducts.length) : pageSize;

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / effectivePageSize),
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const visibleProducts = useMemo(() => {
    if (typeof limitItems === "number") {
      return filteredProducts.slice(0, limitItems);
    }
    if (pageSize === "all") {
      return filteredProducts;
    }
    const start = (currentPage - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, limitItems, pageSize, currentPage]);

  if (isLoading) {
    return (
      <section className="py-6">
        <LoadingState message="Cargando productos desde Firestore..." />
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-6">
        <ErrorAlert message={error} />
      </section>
    );
  }

  return (
    <section className="py-2">
      {/* Encabezado de sección */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 text-2xl text-[#facc15]">★</span>
          <div>
            <h2 className="text-2xl font-extrabold text-[var(--text)]">
              Productos destacados
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Precios bajos todos los días en Supermercado Pague Menos
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#facc15] px-4 py-1.5 text-xs font-extrabold text-slate-950 shadow-xs">
          <span>{filteredProducts.length} disponibles</span>
          <span>›</span>
        </span>
      </div>

      {/* Barra de filtros con íconos */}
      {showFilters && (
        <div className="mb-6 space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 shadow-xs backdrop-blur-xs">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectCategory(tab.id)}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                    active
                      ? "bg-[#0066cc] text-white shadow-xs"
                      : "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-[var(--primary)]"
                  }`}
                >
                  {tab.icon && (
                    <img
                      src={tab.icon}
                      alt=""
                      className="h-5 w-5 object-contain"
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-[var(--text-muted)]">
                Buscar
              </label>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ej. Coca, Alfajor, Yerba..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[var(--text-muted)]">
                Ordenar por
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[var(--primary)] focus:outline-none"
              >
                <option value="default">Por defecto</option>
                <option value="price-asc">Precio: Menor a mayor</option>
                <option value="price-desc">Precio: Mayor a menor</option>
              </select>
            </div>

            {typeof limitItems !== "number" && (
              <div>
                <label className="mb-1 block text-xs font-bold text-[var(--text-muted)]">
                  Productos por página
                </label>
                <select
                  value={String(pageSize)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPageSize(val === "all" ? "all" : Number(val));
                  }}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[var(--primary)] focus:outline-none"
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size} por página
                    </option>
                  ))}
                  <option value="all">Todos</option>
                </select>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 py-1">
              <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--text)]">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="h-4 w-4 accent-[#0066cc]"
                />
                Solo con stock
              </label>

              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-bold text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:bg-[var(--surface)]"
              >
                <img
                  src={escobaImg}
                  alt=""
                  className="h-4 w-4 rounded-xs bg-slate-800 p-0.5 object-contain"
                />
                <span>Limpiar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grilla de productos */}
      {visibleProducts.length === 0 ? (
        <EmptyState
          title="No se encontraron productos"
          description="Probá cambiando la categoría o limpiando el texto de búsqueda."
          actionLabel="Limpiar filtros"
          onAction={clearFilters}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {visibleProducts.map((product) => {
              const quantityInCart = getQuantityInCart(product.id);
              const isOutOfStock =
                product.stock <= 0 || quantityInCart >= product.stock;

              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <div className="relative mb-3 flex h-44 items-center justify-center overflow-hidden rounded-xl bg-white p-3">
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product)}
                        aria-label={
                          isFavorite(product.id)
                            ? "Quitar de favoritos"
                            : "Agregar a favoritos"
                        }
                        className="absolute top-2 left-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/90 text-base shadow-xs transition-transform hover:scale-110"
                      >
                        {isFavorite(product.id) ? "❤️" : "🤍"}
                      </button>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />

                      {quantityInCart > 0 && (
                        <span className="absolute top-2 right-2 rounded-full bg-[#facc15] px-2.5 py-0.5 text-xs font-extrabold text-slate-950 shadow-xs">
                          +{quantityInCart}
                        </span>
                      )}
                    </div>

                    <h3 className="line-clamp-2 text-sm font-bold text-[var(--text)]">
                      {product.name}
                    </h3>

                    <p className="mt-1 line-clamp-1 text-xs text-[var(--text-muted)]">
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
                      className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0066cc] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0052a3] disabled:cursor-not-allowed disabled:opacity-50"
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

          {/* Controles de paginación */}
          {typeof limitItems !== "number" && totalPages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-xs">
              <p className="text-sm text-[var(--text-muted)]">
                Página{" "}
                <span className="font-bold text-[var(--text)]">
                  {currentPage}
                </span>{" "}
                de{" "}
                <span className="font-bold text-[var(--text)]">
                  {totalPages}
                </span>
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-bold text-[var(--text)] transition-colors hover:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  ‹ Anterior
                </button>

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  className="cursor-pointer rounded-xl bg-[#0066cc] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#0052a3] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Siguiente ›
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}