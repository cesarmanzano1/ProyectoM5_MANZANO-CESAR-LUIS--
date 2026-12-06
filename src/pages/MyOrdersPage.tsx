//src/pages/MyOrdersPage.tsx
import { useEffect, useState, type JSX } from "react";
import { useAuth } from "../contexts/auth/useAuth";
import { getOrdersByUser } from "../services/orders.service";
import type { Order } from "../types/order.types";
import { LoadingState } from "../feedback/LoadingState";

export function MyOrdersPage(): JSX.Element {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getOrdersByUser(user.uid);
        if (active) setOrders(data);
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "No se pudieron cargar tus compras.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [user]);

  if (loading) return <LoadingState message="Cargando mis compras..." />;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--text)]">Mis Compras</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Presentá el código de tu orden en el local para retirar tu pedido.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-400 bg-red-500/10 p-4 text-sm text-red-500">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="font-bold text-[var(--text)]">Todavía no realizaste compras.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                <div>
                  <span className="text-xs font-bold uppercase text-[var(--text-muted)]">
                    Código de orden
                  </span>
                  <p className="font-mono text-sm font-extrabold text-[var(--text)]">
                    {order.id}
                  </p>
                </div>

                <div className="text-right">
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
                    {order.status} · Retiro en local
                  </span>
                  {order.createdAt && (
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {order.createdAt.toLocaleString("es-AR")}
                    </p>
                  )}
                </div>
              </div>

              <ul className="mt-3 divide-y divide-[var(--border)] text-sm">
                {order.items.map((item, i) => (
                  <li
                    key={`${order.id}-${item.productId}-${i}`}
                    className="flex items-center justify-between py-2"
                  >
                    <span>
                      <strong className="font-bold">{item.name}</strong> × {item.quantity}
                      <span className="ml-2 text-xs text-[var(--text-muted)]">
                        (${item.price.toLocaleString("es-AR")} c/u)
                      </span>
                    </span>
                    <span className="font-bold">
                      ${(item.price * item.quantity).toLocaleString("es-AR")}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3">
                <span className="text-sm font-bold text-[var(--text-muted)]">
                  Total abonado (simulado)
                </span>
                <span className="text-xl font-extrabold text-[var(--primary)]">
                  ${order.total.toLocaleString("es-AR")}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}