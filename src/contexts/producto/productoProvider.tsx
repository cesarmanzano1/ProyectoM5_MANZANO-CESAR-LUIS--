// src/contexts/producto/productoProvider.tsx

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { getProducts } from "../../services/product_sevices";
import type { Product } from "../../types/Product_types";
import { ProductsContext } from "./productContext";

// Provider:
export const ProductsProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError("");
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Error al cargar los productos",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const value = useMemo(
    () => ({ products, isLoading, error }),
    [products, isLoading, error],
  );

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
};