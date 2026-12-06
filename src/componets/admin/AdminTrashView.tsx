// src/components/admin/AdminTrashView.tsx
import { useMemo, useState, type JSX } from "react";
import { useProducts } from "../../contexts/producto/useProducts";
import type { Product } from "../../types/Product_types";
import { Modal } from "../../ui/Modal";
import { Button } from "../../ui/Button";
import papeleraImg from "../../assets/papelera.png";

export function AdminTrashView(): JSX.Element {
  const { products, restoreFromTrash, deleteProductPermanently } = useProducts();

  const trashProducts = useMemo(
    () => products.filter((p) => Boolean(p.isDeleted)),
    [products],
  );

  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const handleRestore = async (product: Product) => {
    setBusyId(product.id);
    try {
      await restoreFromTrash(product.id);
    } finally {
      setBusyId(null);
    }
  };

  const handlePermanentDelete = async () => {
    if (!productToDelete) return;
    setConfirmLoading(true);
    try {
      await deleteProductPermanently(productToDelete.id);
      setProductToDelete(null);
    } finally {
      setConfirmLoading(false);
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img src={papeleraImg} alt="Papelera" className="h-7 w-7 object-contain" />
          <div>
            <h1 className="m-0 border-none bg-transparent p-0 text-2xl font-extrabold text-[var(--text)]">
              Papelera de Productos
            </h1>
            <p className="text-sm text-[var(--text-muted)]">
              Recuperá productos eliminados o borralos de forma permanente.
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[var(--surface-alt)] px-3.5 py-1 text-xs font-bold text-[var(--text)]">
          {trashProducts.length}{" "}
          {trashProducts.length === 1 ? "producto" : "productos"}
        </span>
      </div>

      {trashProducts.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="font-bold text-[var(--text)]">La papelera está vacía.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {trashProducts.map((product) => {
            const isBusy = busyId === product.id;

            return (
              <div
                key={product.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs"
              >
                <div className="flex items-center gap-3">
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-12 w-12 shrink-0 rounded-xl border border-[var(--border)] bg-white object-contain p-1 opacity-80"
                    />
                  )}
                  <div>
                    <span className="block font-bold text-[var(--text-muted)] line-through">
                      {product.name}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      ${Number(product.price).toLocaleString("es-AR")} · Stock:{" "}
                      {product.stock} u.
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleRestore(product)}
                    className="cursor-pointer rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-500 transition-colors hover:bg-emerald-500 hover:text-white disabled:opacity-40"
                  >
                    {isBusy ? "Restaurando..." : "Restaurar"}
                  </button>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => setProductToDelete(product)}
                    className="cursor-pointer rounded-xl border border-red-500/40 bg-red-500/15 px-3.5 py-2 text-xs font-bold text-red-500 transition-colors hover:bg-red-600 hover:text-white disabled:opacity-40"
                  >
                    Borrar permanentemente
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={Boolean(productToDelete)}
        onClose={() => {
          if (!confirmLoading) setProductToDelete(null);
        }}
        title="Confirmar eliminación permanente"
      >
        {productToDelete && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[var(--text)]">
              ¿Desea borrar permanentemente{" "}
              <strong>"{productToDelete.name}"</strong>? Esta acción no se puede
              deshacer.
            </p>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="outline"
                disabled={confirmLoading}
                onClick={() => setProductToDelete(null)}
              >
                Cancelar
              </Button>
              <Button
                color="danger"
                loading={confirmLoading}
                onClick={handlePermanentDelete}
              >
                Borrar permanentemente
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}