
// //src/router/AppRoutes.tsx
import { Route, Routes } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import { CartPage } from "../pages/CartPage";
import { FavoritesPage } from "../pages/FavoritesPage";
import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";

interface AppRoutesProps {
  onOpenCart?: () => void;
}

export function AppRoutes({ onOpenCart }: AppRoutesProps) {
  return (
    <Routes>
      <Route element={<MainLayout onOpenCart={onOpenCart} />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Route>
    </Routes>
  );
}