// src/components/AdminRoute.tsx
import type { JSX } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/auth/useAuth";

export function AdminRoute({ children }: { children: JSX.Element }): JSX.Element {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="py-10 text-center text-sm">Cargando...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}