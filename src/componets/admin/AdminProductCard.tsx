// src/components/admin/AdminProductCard.tsx
import { Link } from "react-router-dom";
import type { Product } from "../../types/Product_types";
import { Button } from "../../ui/Button";

interface AdminProductCardProps {
  product: Product;
  onDelete: (id: string) => Promise<void>;
  deletingId: string | null;
}

export const AdminProductCard = ({
  product,
  onDelete,
  deletingId,
}: AdminProductCardProps) => {
  const isDeleting = deletingId === product.id;

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs">
      <div>
        <div className="mb-3 flex h-40 items-center justify-center rounded-xl bg-white p-3">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--surface-alt)] px-2.5 py-0.5 text-xs font-bold text-[var(--text-muted)]">
            {product.categoryId ?? "general"}
          </span>
          <span className="text-xs font-semibold text-[var(--text-muted)]">
            Stock: {product.stock} u.
          </span>
        </div>

        <h3 className="mt-2 line-clamp-1 text-base font-bold text-[var(--text)]">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">
          {product.description}
        </p>
      </div>

      <div className="mt-4 border-t border-[var(--border)] pt-3">
        <p className="mb-3 text-xl font-extrabold text-[var(--primary)]">
          ${product.price.toLocaleString("es-AR")}
        </p>

        <div className="flex items-center gap-2">
          <Link
            to={`/admin/products/edit/${product.id}`}
            className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-center text-xs font-bold text-[var(--text)] hover:border-[var(--primary)]"
          >
            ✏️ Editar
          </Link>

          <Button
            variant="solid"
            color="danger"
            loading={isDeleting}
            onClick={() => onDelete(product.id)}
            className="px-3 py-2 text-xs"
          >
            🗑️ Eliminar
          </Button>
        </div>
      </div>
    </article>
  );
};