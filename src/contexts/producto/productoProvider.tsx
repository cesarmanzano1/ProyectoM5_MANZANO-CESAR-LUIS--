// src/contexts/producto/productoProvider.tsx
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  createProduct,
  deleteProduct,
  restoreProduct,
  moveProductToTrash,
  getProducts,
  permanentDeleteProduct,
  updateProduct,
  type CreateProductInput,
  type UpdateProductInput,
} from "../../services/product_sevices";
import type { Product } from "../../types/Product_types";
import { ProductsContext } from "./productContext";

export const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al cargar los productos",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const addProduct = useCallback(async (input: CreateProductInput) => {
    const created = await createProduct(input);
    setProducts((prev) => [created, ...prev]);
    return created;
  }, []);

  const editProduct = useCallback(
    async (id: string, input: UpdateProductInput) => {
      await updateProduct(id, input);
      setProducts((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...input } : item)),
      );
    },
    [],
  );

  const removeProduct = useCallback(async (id: string) => {
    await deleteProduct(id);
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const moveToTrash = useCallback(async (id: string) => {
    await moveProductToTrash(id);
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isDeleted: true } : item)),
    );
  }, []);

  const restoreFromTrash = useCallback(async (id: string) => {
    await restoreProduct(id);
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isDeleted: false } : item,
      ),
    );
  }, []);

  const deleteProductPermanently = useCallback(async (id: string) => {
    await permanentDeleteProduct(id);
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      products,
      isLoading,
      error,
      refreshProducts,
      addProduct,
      editProduct,
      removeProduct,
      moveToTrash,
      restoreFromTrash,
      deleteProductPermanently,
    }),
    [
      products,
      isLoading,
      error,
      refreshProducts,
      addProduct,
      editProduct,
      removeProduct,
      moveToTrash,
      restoreFromTrash,
      deleteProductPermanently,
    ],
  );

  return (
    <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
  );
};