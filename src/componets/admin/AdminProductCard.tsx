// // src/components/admin/AdminProductCard.tsx
// src/components/admin/AdminProductCard.tsx
import { Link } from "react-router-dom";
import type { Product } from "../../types/Product_types";
import boligrafoImg from "../../assets/boligrafo.png";

interface AdminProductCardProps {
  product: Product;
  onMoveToTrash: (id: string) => Promise<void>;
  deletingId: string | null;
}

export const AdminProductCard = ({
  product,
  onMoveToTrash,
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
          ${Number(product.price).toLocaleString("es-AR")}
        </p>

        <div className="flex items-center justify-end gap-2">
          <Link
            to={`/admin/products/edit/${product.id}`}
            title="Editar producto"
            aria-label={`Editar ${product.name}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] transition-colors hover:border-[#0066cc] hover:bg-blue-500/10"
          >
            <img
              src={boligrafoImg}
              alt="Editar"
              className="h-4 w-4 object-contain"
            />
          </Link>

          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onMoveToTrash(product.id)}
            aria-label={`Mover ${product.name} a la papelera`}
            title="Mover a papelera"
            className="bin-button"
          >
            <svg
              className="bin-top"
              viewBox="0 0 39 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line y1="5" x2="39" y2="5" stroke="white" strokeWidth="4" />
              <line
                x1="12"
                y1="1.5"
                x2="26.0357"
                y2="1.5"
                stroke="white"
                strokeWidth="3"
              />
            </svg>
            <svg
              className="bin-bottom"
              viewBox="0 0 33 39"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <mask id={`card-bin-${product.id}`} fill="white">
                <path d="M0 0H33V35C33 37.2091 31.2091 39 29 39H4C1.79086 39 0 37.2091 0 35V0Z" />
              </mask>
              <path
                d="M0 0H33H0ZM37 35C37 39.4183 33.4183 43 29 43H4C-0.418278 43 -4 39.4183 -4 35H4H29H37ZM4 43C-0.418278 43 -4 39.4183 -4 35V0H4V35V43ZM37 0V35C37 39.4183 33.4183 43 29 43V35V0H37Z"
                fill="white"
                mask={`url(#card-bin-${product.id})`}
              />
              <path d="M12 6L12 29" stroke="white" strokeWidth="4" />
              <path d="M21 6V29" stroke="white" strokeWidth="4" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};