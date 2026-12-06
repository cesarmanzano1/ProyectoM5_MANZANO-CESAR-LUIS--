// // src/components/admin/AdminOrderList.tsx
// src/components/admin/AdminOrderList.tsx
import { useEffect, useState, type JSX } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../config/firebase";
import type { Order } from "../../types/order.types";
import { LoadingState } from "../../feedback/LoadingState";
import { Modal } from "../../ui/Modal";
import { Button } from "../../ui/Button";

export function AdminOrderList(): JSX.Element {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [unreadIds, setUnreadIds] = useState<string[]>([]);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snap) => {
      const mapped: Order[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: String(data.userId ?? ""),
          userEmail: String(data.userEmail ?? ""),
          userName: String(data.userName ?? "Cliente"),
          items: Array.isArray(data.items) ? data.items : [],
          total: Number(data.total ?? 0),
          status: "confirmada",
          pickupMode: "retiro_en_local",
          createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : undefined,
        };
      });

      if (initialized) {
        snap.docChanges().forEach((change) => {
          if (change.type === "added") {
            setUnreadIds((prev) =>
              prev.includes(change.doc.id) ? prev : [change.doc.id, ...prev],
            );
          }
        });
      } else {
        setInitialized(true);
      }

      setOrders(mapped);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [initialized]);

  const markAsRead = (orderId: string) => {
    setUnreadIds((prev) => prev.filter((id) => id !== orderId));
  };

  const markAllAsRead = () => {
    setUnreadIds([]);
  };

  if (loading) return <LoadingState message="Cargando ventas..." />;

  return (
    <div className="space-y-5">
      {/* Encabezado + Notificación de nueva venta */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--text)]">Ventas / Pedidos</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Pedidos confirmados para retiro en el local.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 shadow-xs">
          <span className="text-lg">🔔</span>
          <span className="text-sm font-bold text-[var(--text)]">
            Nuevas ventas:
          </span>
          <span className="rounded-full bg-[#facc15] px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
            {unreadIds.length}
          </span>
          {unreadIds.length > 0 && (
            <button
              type="button"
              onClick={markAllAsRead}
              className="cursor-pointer text-xs font-bold text-[var(--primary)] hover:underline"
            >
              Marcar todas como leídas
            </button>
          )}
        </div>
      </div>

      {unreadIds.length > 0 && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400 bg-amber-500/15 px-4 py-3 text-sm font-semibold"
        >
          <span>
            ¡Ingresó {unreadIds.length === 1 ? "una nueva venta" : `${unreadIds.length} ventas nuevas`} para preparar en el local!
          </span>
          <button
            type="button"
            onClick={markAllAsRead}
            className="cursor-pointer rounded-lg bg-[var(--surface)] px-3 py-1 text-xs font-bold"
          >
            Marcar como leída
          </button>
        </div>
      )}

      {/* Tabla de Ventas */}
      {orders.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="font-bold text-[var(--text)]">No hay ventas registradas todavía.</p>
        </div>
      ) : (
        <>
          {/* Vista en tarjetas para móvil (< md) */}
          <div className="space-y-3 md:hidden">
            {orders.map((order) => {
              const isUnread = unreadIds.includes(order.id);
              return (
                <article
                  key={order.id}
                  className={`rounded-2xl border border-[var(--border)] p-4 shadow-xs ${
                    isUnread ? "bg-amber-500/10" : "bg-[var(--surface)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate font-mono text-xs font-bold text-[var(--text)]">
                          {order.id}
                        </span>
                        {isUnread && (
                          <span className="rounded-full bg-[#facc15] px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                            NUEVA
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {order.createdAt ? order.createdAt.toLocaleString("es-AR") : "—"}
                      </p>
                    </div>

                    <span className="shrink-0 text-base font-extrabold text-[var(--primary)]">
                      ${order.total.toLocaleString("es-AR")}
                    </span>
                  </div>

                  <div className="mt-2.5 border-t border-[var(--border)] pt-2.5 text-xs">
                    <p className="font-bold text-[var(--text)]">{order.userName}</p>
                    <p className="truncate text-[var(--text-muted)]">{order.userEmail}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-end gap-3 border-t border-[var(--border)] pt-3">
                    {isUnread && (
                      <button
                        type="button"
                        onClick={() => markAsRead(order.id)}
                        className="cursor-pointer text-xs font-bold text-[var(--primary)] hover:underline"
                      >
                        Marcar leída
                      </button>
                    )}
                    <Button
                      variant="outline"
                      onClick={() => {
                        markAsRead(order.id);
                        setSelectedOrder(order);
                      }}
                    >
                      Ver detalle
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Vista en tabla para escritorio (md+) */}
          <div className="hidden overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-xs font-extrabold uppercase text-[var(--text-muted)]">
                  <th className="px-4 py-3">ID Orden</th>
                  <th className="px-4 py-3">Fecha / Hora</th>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Monto Total</th>
                  <th className="px-4 py-3 text-center">Detalle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {orders.map((order) => {
                  const isUnread = unreadIds.includes(order.id);
                  return (
                    <tr
                      key={order.id}
                      className={isUnread ? "bg-amber-500/10" : undefined}
                    >
                      <td className="px-4 py-3 font-mono text-xs font-bold">
                        {order.id}
                        {isUnread && (
                          <span className="ml-2 rounded-full bg-[#facc15] px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                            NUEVA
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs text-[var(--text-muted)]">
                        {order.createdAt ? order.createdAt.toLocaleString("es-AR") : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold">{order.userName}</div>
                        <div className="text-xs text-[var(--text-muted)]">{order.userEmail}</div>
                      </td>
                      <td className="px-4 py-3 font-extrabold text-[var(--primary)]">
                        ${order.total.toLocaleString("es-AR")}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            variant="outline"
                            onClick={() => {
                              markAsRead(order.id);
                              setSelectedOrder(order);
                            }}
                          >
                            Ver detalle
                          </Button>
                          {isUnread && (
                            <button
                              type="button"
                              onClick={() => markAsRead(order.id)}
                              className="cursor-pointer text-xs font-bold text-[var(--primary)] hover:underline"
                            >
                              Marcar leída
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Modal / Ticket para armar el pedido en el local */}
      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Ticket Orden #${selectedOrder.id}` : "Detalle"}
      >
        {selectedOrder && (
          <div className="space-y-3 text-sm">
            <p>
              <strong>Cliente:</strong> {selectedOrder.userName} ({selectedOrder.userEmail})
            </p>
            <p>
              <strong>Modalidad:</strong> Retiro en el local
            </p>
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
              {selectedOrder.items.map((item, idx) => (
                <div
                  key={`${selectedOrder.id}-modal-${item.productId}-${idx}`}
                  className="flex items-center justify-between py-2"
                >
                  <span>
                    <strong>{item.name}</strong> — Cant: <strong>{item.quantity}</strong> × $
                    {item.price.toLocaleString("es-AR")}
                  </span>
                  <span className="font-bold">
                    ${(item.price * item.quantity).toLocaleString("es-AR")}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-2 text-base font-extrabold">
              <span>Total:</span>
              <span className="text-[var(--primary)]">
                ${selectedOrder.total.toLocaleString("es-AR")}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
// import { useEffect, useState, type JSX } from "react";
// import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
// import { db } from "../../config/firebase";
// import type { Order } from "../../types/order.types";
// import { LoadingState } from "../../feedback/LoadingState";
// import { Modal } from "../../ui/Modal";
// import { Button } from "../../ui/Button";

// export function AdminOrderList(): JSX.Element {
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
//   const [unreadIds, setUnreadIds] = useState<string[]>([]);
//   const [initialized, setInitialized] = useState(false);

//   useEffect(() => {
//     const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));

//     const unsubscribe = onSnapshot(q, (snap) => {
//       const mapped: Order[] = snap.docs.map((d) => {
//         const data = d.data();
//         return {
//           id: d.id,
//           userId: String(data.userId ?? ""),
//           userEmail: String(data.userEmail ?? ""),
//           userName: String(data.userName ?? "Cliente"),
//           items: Array.isArray(data.items) ? data.items : [],
//           total: Number(data.total ?? 0),
//           status: "confirmada",
//           pickupMode: "retiro_en_local",
//           createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : undefined,
//         };
//       });

//       if (initialized) {
//         snap.docChanges().forEach((change) => {
//           if (change.type === "added") {
//             setUnreadIds((prev) =>
//               prev.includes(change.doc.id) ? prev : [change.doc.id, ...prev],
//             );
//           }
//         });
//       } else {
//         setInitialized(true);
//       }

//       setOrders(mapped);
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, [initialized]);

//   const markAsRead = (orderId: string) => {
//     setUnreadIds((prev) => prev.filter((id) => id !== orderId));
//   };

//   const markAllAsRead = () => {
//     setUnreadIds([]);
//   };

//   if (loading) return <LoadingState message="Cargando ventas..." />;

//   return (
//     <div className="space-y-5">
//       {/* Encabezado + Notificación de nueva venta */}
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h1 className="text-2xl font-extrabold text-[var(--text)]">Ventas / Pedidos</h1>
//           <p className="text-sm text-[var(--text-muted)]">
//             Pedidos confirmados para retiro en el local.
//           </p>
//         </div>

//         <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 shadow-xs">
//           <span className="text-lg">🔔</span>
//           <span className="text-sm font-bold text-[var(--text)]">
//             Nuevas ventas:
//           </span>
//           <span className="rounded-full bg-[#facc15] px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
//             {unreadIds.length}
//           </span>
//           {unreadIds.length > 0 && (
//             <button
//               type="button"
//               onClick={markAllAsRead}
//               className="cursor-pointer text-xs font-bold text-[var(--primary)] hover:underline"
//             >
//               Marcar todas como leídas
//             </button>
//           )}
//         </div>
//       </div>

//       {unreadIds.length > 0 && (
//         <div
//           role="status"
//           className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400 bg-amber-500/15 px-4 py-3 text-sm font-semibold"
//         >
//           <span>
//             ¡Ingresó {unreadIds.length === 1 ? "una nueva venta" : `${unreadIds.length} ventas nuevas`} para preparar en el local!
//           </span>
//           <button
//             type="button"
//             onClick={markAllAsRead}
//             className="cursor-pointer rounded-lg bg-[var(--surface)] px-3 py-1 text-xs font-bold"
//           >
//             Marcar como leída
//           </button>
//         </div>
//       )}

//       {/* Tabla de Ventas */}
//       {orders.length === 0 ? (
//         <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
//           <p className="font-bold text-[var(--text)]">No hay ventas registradas todavía.</p>
//         </div>
//       ) : (
//         <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
//           <table className="w-full border-collapse text-left text-sm">
//             <thead>
//               <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-xs font-extrabold uppercase text-[var(--text-muted)]">
//                 <th className="px-4 py-3">ID Orden</th>
//                 <th className="px-4 py-3">Fecha / Hora</th>
//                 <th className="px-4 py-3">Cliente</th>
//                 <th className="px-4 py-3">Monto Total</th>
//                 <th className="px-4 py-3 text-center">Detalle</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-[var(--border)]">
//               {orders.map((order) => {
//                 const isUnread = unreadIds.includes(order.id);
//                 return (
//                   <tr
//                     key={order.id}
//                     className={isUnread ? "bg-amber-500/10" : undefined}
//                   >
//                     <td className="px-4 py-3 font-mono text-xs font-bold">
//                       {order.id}
//                       {isUnread && (
//                         <span className="ml-2 rounded-full bg-[#facc15] px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
//                           NUEVA
//                         </span>
//                       )}
//                     </td>
//                     <td className="px-4 py-3 text-xs text-[var(--text-muted)]">
//                       {order.createdAt ? order.createdAt.toLocaleString("es-AR") : "—"}
//                     </td>
//                     <td className="px-4 py-3">
//                       <div className="font-bold">{order.userName}</div>
//                       <div className="text-xs text-[var(--text-muted)]">{order.userEmail}</div>
//                     </td>
//                     <td className="px-4 py-3 font-extrabold text-[var(--primary)]">
//                       ${order.total.toLocaleString("es-AR")}
//                     </td>
//                     <td className="px-4 py-3 text-center">
//                       <div className="flex items-center justify-center gap-2">
//                         <Button
//                           variant="outline"
//                           onClick={() => {
//                             markAsRead(order.id);
//                             setSelectedOrder(order);
//                           }}
//                         >
//                           Ver detalle
//                         </Button>
//                         {isUnread && (
//                           <button
//                             type="button"
//                             onClick={() => markAsRead(order.id)}
//                             className="cursor-pointer text-xs font-bold text-[var(--primary)] hover:underline"
//                           >
//                             Marcar leída
//                           </button>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Modal / Ticket para armar el pedido en el local */}
//       <Modal
//         isOpen={Boolean(selectedOrder)}
//         onClose={() => setSelectedOrder(null)}
//         title={selectedOrder ? `Ticket Orden #${selectedOrder.id}` : "Detalle"}
//       >
//         {selectedOrder && (
//           <div className="space-y-3 text-sm">
//             <p>
//               <strong>Cliente:</strong> {selectedOrder.userName} ({selectedOrder.userEmail})
//             </p>
//             <p>
//               <strong>Modalidad:</strong> Retiro en el local
//             </p>
//             <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
//               {selectedOrder.items.map((item, idx) => (
//                 <div
//                   key={`${selectedOrder.id}-modal-${item.productId}-${idx}`}
//                   className="flex items-center justify-between py-2"
//                 >
//                   <span>
//                     <strong>{item.name}</strong> — Cant: <strong>{item.quantity}</strong> × $
//                     {item.price.toLocaleString("es-AR")}
//                   </span>
//                   <span className="font-bold">
//                     ${(item.price * item.quantity).toLocaleString("es-AR")}
//                   </span>
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-between pt-2 text-base font-extrabold">
//               <span>Total:</span>
//               <span className="text-[var(--primary)]">
//                 ${selectedOrder.total.toLocaleString("es-AR")}
//               </span>
//             </div>
//           </div>
//         )}
//       </Modal>
//     </div>
//   );
// }