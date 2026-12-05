// src/router/ProtectedAdminRoute.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/auth/useAuth";

export const ProtectedAdminRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="py-10 text-center text-sm">Cargando...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};