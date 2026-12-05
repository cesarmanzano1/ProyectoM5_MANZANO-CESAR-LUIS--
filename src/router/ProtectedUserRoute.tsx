//src/router/ProtectedUserRoute.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/auth/useAuth";

export const ProtectedUserRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="py-10 text-center text-sm">Cargando...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};