// src/contexts/producto/productoContext_Types.ts

import type { Product } from "../../types/Product_types";

//* Types:
export interface ProductsContextType {
  // Estado
  products: Product[];
//   selectedCategory: string;
  isLoading: boolean;
  error: string;

  // Acciones
//   fetchProducts: () => Promise<void>;
//   fetchProductsByCategory: (categoryId: string) => Promise<void>;
//   getProductById: (id: string) => Product | undefined;
//   clearError: () => void;
}