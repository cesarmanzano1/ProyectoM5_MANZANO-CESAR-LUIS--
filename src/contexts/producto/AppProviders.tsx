// src/contexts/producto/AppProviders.tsx
import type { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../auth/AuthProvider";
import { CartProvider } from "../carrito/carrProvider";
import { FavoritesProvider } from "../favorites/FavoritesProvider";
import { ProductsProvider } from "../producto/productoProvider";
import { ThemeProvider } from "../theme/ThemeProvider";

export const AppProviders = ({ children }: { children: ReactNode }) => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <ProductsProvider>
            <FavoritesProvider>
              <CartProvider>{children}</CartProvider>
            </FavoritesProvider>
          </ProductsProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};
