//src/pages/CartPage.tsx

import { Title } from "../ui/Title";
import { useCart } from "../contexts/carrito/usecarrito";
import { Button } from "../ui/Button";
import carritoVacioImg from "../assets/carro_vacio.png";
export function CartPage() {
  const {
    items,
    totalItems,
    totalPrice,
    addToCart,
    decrementQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        {/* <Title as="h1">Tu Carrito</Title> */}
        <span className="rounded-full bg-[var(--secondary)] px-3 py-1 text-xs font-bold text-[var(--secondary-contrast)]">
          {totalItems} {totalItems === 1 ? "unidad" : "unidades"}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <img
            src={carritoVacioImg}
            alt="Carrito vacío"
            className="mx-auto mb-4 h-32 w-32 object-contain"
          />
          <p className="text-base font-bold text-[var(--text)]">
            El carrito está vacío
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Agregá productos desde Inicio o Productos para empezar.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-16 w-16 rounded-xl bg-white object-contain p-1"
                />
                <div>
                  <h2 className="text-base font-bold text-[var(--text)]">
                    {product.name}
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    ${product.price.toLocaleString("es-AR")} c/u
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--primary)]">
                    Subtotal: ${(product.price * quantity).toLocaleString("es-AR")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => decrementQuantity(product.id)}
                    className="h-8 w-8 cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] font-bold"
                  >
                    -
                  </button>
                  <span className="w-7 text-center text-sm font-bold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={quantity >= product.stock}
                    onClick={() => addToCart(product)}
                    className="h-8 w-8 cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] font-bold disabled:opacity-40"
                  >
                    +
                  </button>
                </div>

                <Button
                  variant="outline"
                  color="danger"
                  onClick={() => removeFromCart(product.id)}
                >
                  Eliminar
                </Button>
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div>
              <span className="text-sm text-[var(--text-muted)]">
                Total a pagar
              </span>
              <p className="text-2xl font-extrabold text-[var(--primary)]">
                ${totalPrice.toLocaleString("es-AR")}
              </p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={clearCart}>
                Vaciar carrito
              </Button>
              <Button
                onClick={() => {
                  alert(
                    `¡Compra confirmada! Total: $${totalPrice.toLocaleString("es-AR")}`,
                  );
                  clearCart();
                }}
              >
                Finalizar compra
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}