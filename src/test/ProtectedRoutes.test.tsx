// src/test/ProtectedRoutes.test.tsx
import { describe, expect, test } from "vitest";
import { Route, Routes } from "react-router-dom";
import { screen } from "@testing-library/react";
import { ProtectedAdminRoute } from "../router/ProtectedAdminRoute";
import { ProtectedUserRoute } from "../router/ProtectedUserRoute";
import {
  adminUserFixture,
  customerUserFixture,}from "./fixtures";
  import {renderWithProviders,
} from "./renderWithProviders";

type RenderOpts = NonNullable<Parameters<typeof renderWithProviders>[1]>;

function renderRouteHarness(
  initialRoute: string,
  authOverride?: RenderOpts["auth"],
) {
  return renderWithProviders(
    <Routes>
      <Route path="/" element={<div>Página de Inicio</div>} />
      <Route path="/login" element={<div>Página de Login</div>} />
      <Route element={<ProtectedUserRoute />}>
        <Route path="/my-orders" element={<div>Mis Compras Contenido</div>} />
      </Route>
      <Route element={<ProtectedAdminRoute />}>
        <Route path="/admin" element={<div>Panel Admin Contenido</div>} />
      </Route>
    </Routes>,
    { route: initialRoute, auth: authOverride },
  );
}
describe("Rutas protegidas", () => {
  test("redirige a /login si el usuario no está autenticado", () => {
    renderRouteHarness("/my-orders", { user: null, loading: false });
    expect(screen.getByText("Página de Login")).toBeInTheDocument();
  });

  test("redirige a / si un cliente intenta entrar a /admin", () => {
    renderRouteHarness("/admin", {
      user: customerUserFixture,
      loading: false,
      role: "customer",
    });
    expect(screen.getByText("Página de Inicio")).toBeInTheDocument();
  });

  test("permite el acceso a /admin si el usuario tiene rol admin", () => {
    renderRouteHarness("/admin", {
      user: adminUserFixture,
      loading: false,
      role: "admin",
      isAdmin: true,
    });
    expect(screen.getByText("Panel Admin Contenido")).toBeInTheDocument();
  });
});