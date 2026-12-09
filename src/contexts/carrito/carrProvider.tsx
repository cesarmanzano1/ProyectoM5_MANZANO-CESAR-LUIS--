// src/contexts/carrProvider.tsx
import { useEffect, useMemo, useReducer, type ReactNode } from "react";
import type { Product } from "../../types/Product_types";
import { useAuth } from "../auth/useAuth";
import type { CartState } from "./carrcontext_types";
import { cartReducer } from "./CartReducer";
import { CartContext } from "./corrcontexs";

const getCartStorageKey = (uid?: string) =>
  uid ? `pague_menos_cart_${uid}` : "pague_menos_cart_guest";

const loadCartFromStorage = (storageKey: string): CartState => {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return { items: [] };
    const parsed = JSON.parse(saved);
    return { items: Array.isArray(parsed) ? parsed : [] };
  } catch {
    return { items: [] };
  }
};

interface CarrProviderProps {
  children: ReactNode;
}

export const CartProvider = ({ children }: CarrProviderProps) => {
  const { user, loading } = useAuth();
  const storageKey = getCartStorageKey(user?.uid);

  const [state, dispatch] = useReducer(
    cartReducer,
    storageKey,
    loadCartFromStorage,
  );

  // Cuando cambia el usuario (login o logout), cargar el carrito correspondiente
  useEffect(() => {
    if (loading) return;
    const nextState = loadCartFromStorage(storageKey);
    dispatch({ type: "SET_CART", payload: nextState.items });
  }, [storageKey, loading]);

  // Guardar cambios en la clave del usuario activo
  useEffect(() => {
    if (loading) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(state.items));
    } catch {
      // Ignorar errores de cuota o modo privado
    }
  }, [state.items, storageKey, loading]);

  const totalItems = useMemo(
    () => state.items.reduce((acc, item) => acc + item.quantity, 0),
    [state.items],
  );

  const totalPrice = useMemo(
    () =>
      state.items.reduce(
        (acc, item) => acc + item.product.price * item.quantity,
        0,
      ),
    [state.items],
  );

  const addToCart = (product: Product) => {
    dispatch({ type: "ADD_ITEM_TO_CART", payload: product });
  };

  const decrementQuantity = (id: string) => {
    dispatch({ type: "DECREMENT_QUANTITY", payload: id });
  };

  const removeFromCart = (id: string) => {
    dispatch({ type: "REMOVE_ITEM_FROM_CART", payload: id });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const value = useMemo(
    () => ({
      items: state.items,
      totalItems,
      totalPrice,
      addToCart,
      decrementQuantity,
      removeFromCart,
      clearCart,
    }),
    [state.items, totalItems, totalPrice],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
// import { useEffect, useMemo, useReducer, type ReactNode } from "react";
// import type { Product } from "../../types/Product_types";
// import type { CartState } from "./carrcontext_types";
// import { cartReducer } from "./CartReducer";
// import { CartContext } from "./corrcontexs";

// const CART_STORAGE_KEY = "pague_menos_cart";

// const getInitialCartState = (): CartState => {
//   try {
//     const saved = localStorage.getItem(CART_STORAGE_KEY);
//     if (!saved) return { items: [] };
//     const parsed = JSON.parse(saved);
//     return { items: Array.isArray(parsed) ? parsed : [] };
//   } catch {
//     return { items: [] };
//   }
// };

// interface CarrProviderProps {
//   children: ReactNode;
// }

// export const CartProvider = ({ children }: CarrProviderProps) => {
//   // 1. Estado con useReducer + lazy initializer desde localStorage
//   const [state, dispatch] = useReducer(
//     cartReducer,
//     undefined,
//     getInitialCartState,
//   );

//   // Sincronizar cambios del carrito con localStorage
//   useEffect(() => {
//     try {
//       localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
//     } catch {
//       // Ignorar errores de cuota o modo privado
//     }
//   }, [state.items]);

//   // 2. Estados derivados
//   const totalItems = useMemo(
//     () => state.items.reduce((acc, item) => acc + item.quantity, 0),
//     [state.items],
//   );

//   const totalPrice = useMemo(
//     () =>
//       state.items.reduce(
//         (acc, item) => acc + item.product.price * item.quantity,
//         0,
//       ),
//     [state.items],
//   );

//   // 3. Acciones (dispatch)
//   const addToCart = (product: Product) => {
//     dispatch({
//       type: "ADD_ITEM_TO_CART",
//       payload: product,
//     });
//   };

//   const decrementQuantity = (id: string) => {
//     dispatch({
//       type: "DECREMENT_QUANTITY",
//       payload: id,
//     });
//   };

//   const removeFromCart = (id: string) => {
//     dispatch({
//       type: "REMOVE_ITEM_FROM_CART",
//       payload: id,
//     });
//   };

//   const clearCart = () => {
//     dispatch({
//       type: "CLEAR_CART",
//     });
//   };

//   // 4. Memorizar value
//   const value = useMemo(
//     () => ({
//       items: state.items,
//       totalItems,
//       totalPrice,
//       addToCart,
//       decrementQuantity,
//       removeFromCart,
//       clearCart,
//     }),
//     [state.items, totalItems, totalPrice],
//   );

//   return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
// };