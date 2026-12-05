import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  where,
  type DocumentData,
} from "firebase/firestore";
import { db } from "../config/firebase";
import type { CreateOrderInput, Order } from "../types/order.types";

const ordersCollection = collection(db, "orders");

function mapOrder(id: string, data: DocumentData): Order {
  return {
    id,
    userId: String(data.userId ?? ""),
    userEmail: String(data.userEmail ?? ""),
    userName: String(data.userName ?? "Cliente"),
    items: Array.isArray(data.items) ? data.items : [],
    total: Number(data.total ?? 0),
    status: "confirmada",
    pickupMode: "retiro_en_local",
    createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : undefined,
  };
}

export async function createOrderAndDecrementStock(
  input: CreateOrderInput,
): Promise<Order> {
  if (!input.items.length) {
    throw new Error("El carrito está vacío.");
  }

  return runTransaction(db, async (transaction) => {
    const productSnapshots = await Promise.all(
      input.items.map((item) =>
        transaction.get(doc(db, "products", item.productId)),
      ),
    );

    const updates = input.items.map((item, idx) => {
      const snap = productSnapshots[idx];
      if (!snap.exists()) {
        throw new Error(`El producto "${item.name}" ya no existe.`);
      }
      const currentStock = Number(snap.data().stock ?? 0);
      if (currentStock < item.quantity) {
        throw new Error(
          `Stock insuficiente para "${item.name}". Disponible: ${currentStock} u.`,
        );
      }
      return {
        ref: snap.ref,
        nextStock: currentStock - item.quantity,
      };
    });

    for (const u of updates) {
      transaction.update(u.ref, {
        stock: u.nextStock,
        updatedAt: serverTimestamp(),
      });
    }

    const newOrderRef = doc(ordersCollection);
    const orderPayload = {
      userId: input.userId,
      userEmail: input.userEmail,
      userName: input.userName,
      items: input.items,
      total: Number(input.total),
      status: "confirmada" as const,
      pickupMode: "retiro_en_local" as const,
      createdAt: serverTimestamp(),
    };

    transaction.set(newOrderRef, orderPayload);

    return {
      id: newOrderRef.id,
      ...input,
      status: "confirmada",
      pickupMode: "retiro_en_local",
      createdAt: new Date(),
    };
  });
}
export async function getOrdersByUser(userId: string): Promise<Order[]> {
  const q = query(ordersCollection, where("userId", "==", userId));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => mapOrder(d.id, d.data()))
    .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
}
// export async function getOrdersByUser(userId: string): Promise<Order[]> {
//   const q = query(
//     ordersCollection,
//     where("userId", "==", userId),
//     orderBy("createdAt", "desc"),
//   );
//   const snap = await getDocs(q);
//   return snap.docs.map((d) => mapOrder(d.id, d.data()));
// }

export async function getAllOrders(): Promise<Order[]> {
  const q = query(ordersCollection, orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => mapOrder(d.id, d.data()));
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  const snap = await getDoc(doc(db, "orders", orderId));
  if (!snap.exists()) return null;
  return mapOrder(snap.id, snap.data());
}