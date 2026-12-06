// src/test/fixtures.ts
import type { CartState } from "../contexts/carrito/carrcontext_types";
import type { AuthUser } from "../types/Auth.types";
import type { CartItem } from "../types/carrit_types";
import type { Order } from "../types/order.types";
import type { Product } from "../types/Product_types";

export const productFixture: Product = {
  id: "p_1",
  name: "Coca Cola 2.25L",
  description: "Gaseosa sabor cola retornable",
  price: 2500,
  stock: 10,
  categoryId: "gaseosas",
  image: "https://example.com/coca.png",
  isDeleted: false,
  createdAt: new Date("2026-12-01T10:00:00Z"),
  updatedAt: new Date("2026-12-01T10:00:00Z"),
};

export const outOfStockProductFixture: Product = {
  ...productFixture,
  id: "p_sin_stock",
  name: "Alfajor Triple",
  categoryId: "golosinas",
  price: 1200,
  stock: 0,
};

export const deletedProductFixture: Product = {
  ...productFixture,
  id: "p_trash",
  name: "Yerba Mate 1kg",
  categoryId: "mercaderia",
  price: 3800,
  stock: 5,
  isDeleted: true,
};

export const cartItemFixture: CartItem = {
  product: productFixture,
  quantity: 2,
};

export const cartStateFixture: CartState = {
  items: [cartItemFixture],
};

export const adminUserFixture: AuthUser = {
  uid: "u_admin",
  email: "admin@test.com",
  displayName: "Admin Test",
  role: "admin",
};

export const customerUserFixture: AuthUser = {
  uid: "u_customer",
  email: "cliente@test.com",
  displayName: "Cliente Test",
  role: "customer",
};

export const orderFixture: Order = {
  id: "ord_100",
  userId: customerUserFixture.uid,
  userEmail: customerUserFixture.email,
  userName: customerUserFixture.displayName ?? "Cliente Test",
  items: [
    {
      productId: productFixture.id,
      name: productFixture.name,
      price: productFixture.price,
      quantity: 2,
      image: productFixture.image,
    },
  ],
  total: 5000,
  status: "confirmada",
  pickupMode: "retiro_en_local",
  createdAt: new Date("2026-12-05T15:30:00Z"),
};