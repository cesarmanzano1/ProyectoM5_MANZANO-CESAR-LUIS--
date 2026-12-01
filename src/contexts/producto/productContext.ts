// src/contexts/producto/productContext.ts

import { createContext } from "react";
import type { ProductsContextType } from "./productoContext_Types";

//* Context:
export const ProductsContext = createContext<ProductsContextType>({
  products: [],
  isLoading: true,
  error: "",
});