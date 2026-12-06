
//src/types/order.types.ts
export type OrderStatus = "confirmada";

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  items: OrderItemSnapshot[];
  total: number;
  status: OrderStatus;
  pickupMode: "retiro_en_local";
  createdAt?: Date;
}

export interface CreateOrderInput {
  userId: string;
  userEmail: string;
  userName: string;
  items: OrderItemSnapshot[];
  total: number;
}