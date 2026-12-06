// src/contexts/producto/productContext.ts

import { createContext } from "react";
import type { ProductsContextType } from "./productoContext_Types";

export const ProductsContext = createContext<ProductsContextType>({
  products: [],
  isLoading: true,
  error: "",
  refreshProducts: async () => {},
  addProduct: async () => {
    throw new Error("ProductsProvider no inicializado");
  },
  editProduct: async () => {},
  removeProduct: async () => {},
  moveToTrash: async () => {},
  restoreFromTrash: async () => {},
  deleteProductPermanently: async () => {},
});