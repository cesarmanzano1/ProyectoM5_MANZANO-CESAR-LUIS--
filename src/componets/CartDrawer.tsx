//src/components/CartDrawer.tsx
import type { JSX } from "react";
import { useCart } from "../contexts/carrito/usecarrito";
import carritoVacioImg from "../assets/carro_vacio.png";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps): JSX.Element | null {
  const {
    items,
    totalItems,
    totalPrice,
    addToCart,
    decrementQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50">
      <aside className="flex h-full w-full max-w-md flex-col justify-between border-l border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] shadow-xl">
        {/* Encabezado */}
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
          <div>
            <h2 className="text-xl font-bold">Tu Carrito</h2>
            <p className="text-xs text-[var(--text-muted)]">
              {totalItems} {totalItems === 1 ? "unidad" : "unidades"} en total
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm font-semibold hover:bg-[var(--surface-alt)] cursor-pointer"
          >
            ✕ Cerrar
          </button>
        </div>

        {/* Lista de productos */}
        <div className="my-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-[var(--text-muted)]">
              <img
                src={carritoVacioImg}
                alt="Carrito vacío"
                className="mx-auto mb-4 h-32 w-32 object-contain"
              />
              <p className="text-base font-medium">El carrito está vacío</p>
              <p className="mt-1 text-xs">
                Agregá productos desde el  Inicio o Productos para empezar.
              </p>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-14 w-14 rounded-lg bg-white object-contain p-1 shrink-0"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold">{product.name}</h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    ${product.price.toLocaleString("es-AR")} c/u
                  </p>
                  <p className="mt-1 text-xs font-bold text-[var(--primary)]">
                    Subtotal: ${(product.price * quantity).toLocaleString("es-AR")}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => decrementQuantity(product.id)}
                      className="h-7 w-7 rounded-md border border-[var(--border)] bg-[var(--surface)] font-bold hover:bg-[var(--border)] cursor-pointer"
                      aria-label="Restar unidad"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-sm font-bold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      disabled={quantity >= product.stock}
                      onClick={() => addToCart(product)}
                      className="h-7 w-7 rounded-md border border-[var(--border)] bg-[var(--surface)] font-bold hover:bg-[var(--border)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      aria-label="Sumar unidad"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    className="text-xs font-semibold text-red-500 hover:underline cursor-pointer"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Resumen y acciones */}
        <div className="border-t border-[var(--border)] pt-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-base font-bold">Total a pagar</span>
            <span className="text-xl font-extrabold text-[var(--primary)]">
              ${totalPrice.toLocaleString("es-AR")}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={items.length === 0}
              onClick={clearCart}
              className="w-1/3 rounded-xl border border-[var(--border)] px-3 py-2.5 text-sm font-bold hover:bg-[var(--surface-alt)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Vaciar
            </button>

            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => {
                alert(
                  `¡Compra confirmada! Total: $${totalPrice.toLocaleString("es-AR")}`,
                );
                clearCart();
                onClose();
              }}
              className="w-2/3 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-bold text-[var(--primary-contrast)] hover:bg-[var(--primary-hover)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Finalizar compra
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}