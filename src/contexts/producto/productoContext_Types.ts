// src/contexts/producto/productoContext_Types.ts
import type { Product } from "../../types/Product_types";
import type { CreateProductInput, UpdateProductInput } from "../../services/product_sevices";

export interface ProductsContextType {
  products: Product[];
  isLoading: boolean;
  error: string;
  refreshProducts: () => Promise<void>;
  addProduct: (input: CreateProductInput) => Promise<Product>;
  editProduct: (id: string, input: UpdateProductInput) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
  moveToTrash: (id: string) => Promise<void>;
restoreFromTrash: (id: string) => Promise<void>;
deleteProductPermanently: (id: string) => Promise<void>;
}

