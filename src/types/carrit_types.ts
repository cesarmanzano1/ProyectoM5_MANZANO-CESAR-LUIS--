//src/types/carrit_types.ts
import type { Product } from "./Product_types";

export interface CartItem {
  product: Product;
  quantity: number;
}