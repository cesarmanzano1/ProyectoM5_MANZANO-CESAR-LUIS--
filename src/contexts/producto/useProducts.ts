// src/contexts/producto/useProducts.ts

import { useContext } from "react";
import { ProductsContext } from "./productContext";

export const useProducts = () => {
  return useContext(ProductsContext);
};