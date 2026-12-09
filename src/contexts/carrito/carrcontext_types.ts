// src/contexts/CartContext.types.ts
import type { CartItem } from "../../types/carrit_types";
import type { Product } from "../../types/Product_types";

//* Estado:
export type CartState = {
  items: CartItem[];
};

//* Acciones:
export type CartAction =
  | {
      type: "ADD_ITEM_TO_CART";
      payload: Product;
    }
  | {
      type: "DECREMENT_QUANTITY";
      payload: string;
    }
  | {
      type: "REMOVE_ITEM_FROM_CART";
      payload: string;
    }
  | {
      type: "SET_CART";
      payload: CartItem[];
    } // <-- Sin punto y coma acá
  | {
      type: "CLEAR_CART";
    };
   

//* Context Type:
export interface CartContextType {
  //* Estado:
  items: CartItem[];

  //* Estados derivados:
  totalItems: number;
  totalPrice: number;

  //* Acciones (Modifican el Estado):
  addToCart: (product: Product) => void;
  decrementQuantity: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}
