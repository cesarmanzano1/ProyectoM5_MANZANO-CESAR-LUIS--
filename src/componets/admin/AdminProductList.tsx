// src/components/admin/AdminProductList.tsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../../contexts/producto/useProducts";
import { ErrorAlert } from "../../feedback/ErrorAlert";
import { LoadingState } from "../../feedback/LoadingState";

const CATEGORY_OPTIONS = [
  { value: "all", label: "Todas las categorías" },
  { value: "gaseosas", label: "Gaseosas" },
  { value: "golosinas", label: "Golosinas" },
  { value: "mercaderia", label: "Mercadería" },
];

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

export const AdminProductList = () => {
  const { products, isLoading, error, removeProduct, refreshProducts } =
    useProducts();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [pageSize, setPageSize] = useState<number>(20);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const queryText = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        (product.categoryId ?? "").toLowerCase() ===
          selectedCategory.toLowerCase();

      const matchesSearch =
        !queryText ||
        product.name.toLowerCase().includes(queryText) ||
        (product.description ?? "").toLowerCase().includes(queryText);

      return matchesCategory && matchesSearch;
    });
  }, [products, searchTerm, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, pageSize]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredProducts.slice(startIndex, startIndex + pageSize);
  }, [filteredProducts, currentPage, pageSize]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setPageSize(20);
    setCurrentPage(1);
  };

  const handleDelete = async (id: string, name: string) => {
    const confirmed = window.confirm(
      `¿Seguro que querés eliminar "${name}"?`,
    );
    if (!confirmed) return;

    setActionError(null);
    setDeletingId(id);
    try {
      await removeProduct(id);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "No se pudo eliminar el producto",
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return <LoadingState message="Cargando productos..." />;
  }

  return (
    <div className="space-y-5">
      {/* Encabezado */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1>Listado de Productos</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Mostrando {paginatedProducts.length} de {filteredProducts.length}{" "}
            productos filtrados ({products.length} en total)
          </p>
        </div>

        <Link
          to="/admin/products/new"
          className="rounded-xl bg-[#0066cc] px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#0052a3]"
        >
          + Nuevo producto
        </Link>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        <div>
          <label
            htmlFor="admin-search"
            className="mb-1.5 block text-xs font-bold text-[var(--text)]"
          >
            Buscar productos
          </label>
          <input
            id="admin-search"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Nombre del producto..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[#0066cc] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-category"
            className="mb-1.5 block text-xs font-bold text-[var(--text)]"
          >
            Categoría
          </label>
          <select
            id="admin-category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[#0066cc] focus:outline-none"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="admin-page-size"
            className="mb-1.5 block text-xs font-bold text-[var(--text)]"
          >
            Productos por página
          </label>
          <select
            id="admin-page-size"
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[#0066cc] focus:outline-none"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleClearFilters}
          className="h-[38px] w-full cursor-pointer rounded-xl bg-[#2563eb] px-4 py-2 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1d4ed8]"
        >
          Limpiar filtros
        </button>
      </div>

      {error && <ErrorAlert message={error} onRetry={refreshProducts} />}
      {actionError && <ErrorAlert message={actionError} />}

      {/* Paginación */}
      {filteredProducts.length > 0 && (
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="cursor-pointer rounded-xl bg-[#2563eb] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Anterior
          </button>

          <span className="text-sm font-bold text-[var(--text)]">
            Página {currentPage} de {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="cursor-pointer rounded-xl bg-[#2563eb] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente →
          </button>
        </div>
      )}

      {/* Tabla / Lista de productos */}
      {paginatedProducts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="font-bold text-[var(--text)]">
            No se encontraron productos con los filtros seleccionados.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-3 cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-xs font-bold text-[var(--text)] hover:border-[#0066cc]"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                <th className="px-4 py-3.5">Nombre</th>
                <th className="px-4 py-3.5">Precio</th>
                <th className="px-4 py-3.5">Categoría</th>
                <th className="px-4 py-3.5">Stock</th>
                <th className="px-4 py-3.5 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {paginatedProducts.map((product) => {
                const isDeleting = deletingId === product.id;

                return (
                  <tr
                    key={product.id}
                    className="transition-colors hover:bg-[var(--surface-alt)]/60"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.image && (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-10 w-10 shrink-0 rounded-lg border border-[var(--border)] bg-white object-contain p-0.5"
                          />
                        )}
                        <span className="font-semibold text-[var(--text)]">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3 font-medium text-[var(--text)]">
                      ${Number(product.price).toLocaleString("es-AR")}
                    </td>

                    <td className="px-4 py-3 text-[var(--text-muted)]">
                      {product.categoryId ?? "sin categoría"}
                    </td>

                    <td className="px-4 py-3 font-medium text-[var(--text)]">
                      {product.stock}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          to={`/admin/products/edit/${product.id}`}
                          className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-bold text-[var(--text)] transition-colors hover:border-[#0066cc] hover:text-[#0066cc]"
                        >
                          Editar
                        </Link>

                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => handleDelete(product.id, product.name)}
                          aria-label={`Eliminar ${product.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-sm font-extrabold text-red-500 transition-colors hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {isDeleting ? "…" : "✕"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};