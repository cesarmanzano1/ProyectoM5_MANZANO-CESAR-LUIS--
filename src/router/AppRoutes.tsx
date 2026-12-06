
// //src/router/AppRoutes.tsx
import type { JSX } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Header } from "../componets/header";
import { MainLayout } from "../layout/MainLayout";
import { ProtectedAdminRoute } from "./ProtectedAdminRoute";
import { ProtectedUserRoute } from "./ProtectedUserRoute";
import { AdminLayout } from "../layout/AdminLayout";
import { AdminProductList } from "../componets/admin/AdminProductList";
import { AdminProductForm } from "../componets/admin/AdminProductForm";
import { AdminOrderList } from "../componets/admin/AdminOrderList";
import { AdminTrashView } from "../componets/admin/AdminTrashView";

import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";
import { CartPage } from "../pages/CartPage";
import { FavoritesPage } from "../pages/FavoritesPage";
import { MyOrdersPage } from "../pages/MyOrdersPage";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";

interface AppRoutesProps {
  onOpenCart: () => void;
}

export function AppRoutes({ onOpenCart }: AppRoutesProps): JSX.Element {
  return (
    <>
      <Header onOpenCart={onOpenCart} />

      <Routes>
        {/* Rutas con contenedor centrado y márgenes responsive */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />

          <Route element={<ProtectedUserRoute />}>
            <Route path="/cart" element={<CartPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/my-orders" element={<MyOrdersPage />} />
          </Route>
        </Route>

        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Rutas protegidas para rol admin */}
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/products" replace />} />
            <Route path="products" element={<AdminProductList />} />
            <Route path="products/new" element={<AdminProductForm />} />
            <Route path="products/edit/:id" element={<AdminProductForm />} />
            <Route path="orders" element={<AdminOrderList />} />
            <Route path="trash" element={<AdminTrashView />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

// import type { JSX } from "react";
// import { Navigate, Route, Routes } from "react-router-dom";
// import { Header } from "../componets/header";
// import { ProtectedAdminRoute } from "./ProtectedAdminRoute";
// import { ProtectedUserRoute } from "./ProtectedUserRoute";
// import { AdminLayout } from "../layout/AdminLayout";
// import { AdminProductList } from "../componets/admin/AdminProductList";
// import { AdminProductForm } from "../componets/admin/AdminProductForm";
// import { AdminOrderList } from "../componets/admin/AdminOrderList";
// import { AdminTrashView } from "../componets/admin/AdminTrashView";

// import { HomePage } from "../pages/HomePage";
// import { ProductsPage } from "../pages/ProductsPage";
// import { CartPage } from "../pages/CartPage";
// import { FavoritesPage } from "../pages/FavoritesPage";
// import { MyOrdersPage } from "../pages/MyOrdersPage";
// import { LoginPage } from "../pages/LoginPage";
// import { RegisterPage } from "../pages/RegisterPage";

// interface AppRoutesProps {
//   onOpenCart: () => void;
// }

// export function AppRoutes({ onOpenCart }: AppRoutesProps): JSX.Element {
//   return (
//     <>
//       <Header onOpenCart={onOpenCart} />

//       <Routes>
//         {/* Rutas públicas */}
//         <Route path="/" element={<HomePage />} />
//         <Route path="/products" element={<ProductsPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/register" element={<RegisterPage />} />

//         {/* Rutas protegidas para usuario autenticado */}
//         <Route element={<ProtectedUserRoute />}>
//           <Route path="/cart" element={<CartPage />} />
//           <Route path="/favorites" element={<FavoritesPage />} />
//           <Route path="/my-orders" element={<MyOrdersPage />} />
//         </Route>

//         {/* Rutas protegidas para rol admin */}
//         <Route element={<ProtectedAdminRoute />}>
//           <Route path="/admin" element={<AdminLayout />}>
//             <Route index element={<Navigate to="/admin/products" replace />} />
//             <Route path="products" element={<AdminProductList />} />
//             <Route path="products/new" element={<AdminProductForm />} />
//             <Route path="products/edit/:id" element={<AdminProductForm />} />
//             <Route path="orders" element={<AdminOrderList />} />
//             <Route path="trash" element={<AdminTrashView />} />
//           </Route>
//         </Route>

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </>
//   );
// }