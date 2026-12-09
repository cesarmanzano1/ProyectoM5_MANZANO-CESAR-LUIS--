// src/contexts/carrito/CartReducer.ts
import type { CartAction, CartState } from "./carrcontext_types";

export const initialCartState: CartState = {
  items: [],
};

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM_TO_CART": {
      const product = action.payload;
      if (product.stock <= 0) return state;

      const existingItem = state.items.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          return state;
        }
        return {
          ...state,
          items: state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, { product, quantity: 1 }],
      };
    }

    case "DECREMENT_QUANTITY": {
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.product.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };
    }

    case "REMOVE_ITEM_FROM_CART": {
      return {
        ...state,
        items: state.items.filter((item) => item.product.id !== action.payload),
      };
    }
    case "SET_CART": {
      return {
        ...state,
        items: action.payload,
      };
    }
    case "CLEAR_CART": {
      return {
        ...state,
        items: [],
      };
    }

    default:
      return state;
  }
}