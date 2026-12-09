//src/test/renderWithProviders.tsx
import type { ReactNode } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthContext, type AuthContextValue } from "../contexts/auth/AuthContext";
import { CartContext } from "../contexts/carrito/corrcontexs";
import type { CartContextType } from "../contexts/carrito/carrcontext_types";
import { FavoritesContext } from "../contexts/favorites/FavoritesContext";
import type { FavoritesContextType } from "../contexts/favorites/FavoritesContext.types";
import { ProductsContext } from "../contexts/producto/productContext";
import type { ProductsContextType } from "../contexts/producto/productoContext_Types";
import { ThemeContext } from "../contexts/theme/ThemeContext";
import type { ThemeContextType } from "../contexts/theme/ThemeContext.types";
import {
  adminUserFixture,
  cartItemFixture,
  productFixture,
} from "./fixtures";

const defaultAuthValue: AuthContextValue = {
  user: null,
  loading: false,
  role: "guest",
  isAdmin: false,
  canBuy: false,
  signup: async () => adminUserFixture,
  signin: async () => adminUserFixture,
  signinWithGoogle: async () => adminUserFixture,
  logout: async () => {},
};

const defaultProductsValue: ProductsContextType = {
  products: [productFixture],
  isLoading: false,
  error: "",
  refreshProducts: async () => {},
  addProduct: async () => productFixture,
  editProduct: async () => {},
  removeProduct: async () => {},
  moveToTrash: async () => {},
  restoreFromTrash: async () => {},
  deleteProductPermanently: async () => {},
};

const defaultFavoritesValue: FavoritesContextType = {
  favorites: [],
  totalFavorites: 0,
  isFavorite: () => false,
  toggleFavorite: () => {},
  removeFavorite: () => {},
  clearFavorites: () => {},
};

const defaultCartValue: CartContextType = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  addToCart: () => {},
  decrementQuantity: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
};

const defaultThemeValue: ThemeContextType = {
  theme: "light",
  isDark: false,
  toggleTheme: () => {},
  setTheme: () => {},
};

interface ProviderOverrides {
  auth?: Partial<AuthContextValue>;
  products?: Partial<ProductsContextType>;
  favorites?: Partial<FavoritesContextType>;
  cart?: Partial<CartContextType>;
  theme?: Partial<ThemeContextType>;
  route?: string;
}

export function renderWithProviders(
  ui: ReactNode,
  {
    auth,
    products,
    favorites,
    cart,
    theme,
    route = "/",
    ...renderOptions
  }: ProviderOverrides & Omit<RenderOptions, "wrapper"> = {},
) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AuthContext.Provider value={{ ...defaultAuthValue, ...auth }}>
        <ThemeContext.Provider value={{ ...defaultThemeValue, ...theme }}>
          <ProductsContext.Provider value={{ ...defaultProductsValue, ...products }}>
            <FavoritesContext.Provider value={{ ...defaultFavoritesValue, ...favorites }}>
              <CartContext.Provider value={{ ...defaultCartValue, ...cart }}>
                {ui}
              </CartContext.Provider>
            </FavoritesContext.Provider>
          </ProductsContext.Provider>
        </ThemeContext.Provider>
      </AuthContext.Provider>
    </MemoryRouter>,
    renderOptions,
  );
}

export { cartItemFixture, productFixture };