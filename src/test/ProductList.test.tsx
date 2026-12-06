// src/test/ProductList.test.tsx
import { describe, expect, test, vi } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import { ProductList } from "../componets/ProductList";
import {
  deletedProductFixture,
  outOfStockProductFixture,
  productFixture,}from "./fixtures";
import { renderWithProviders } from "./renderWithProviders";
//   productFixture,
//   renderWithProviders,
// } from "./renderWithProviders";

describe("ProductList", () => {
  test("oculta productos eliminados y muestra productos activos", () => {
    renderWithProviders(<ProductList />, {
      products: {
        products: [
          productFixture,
          outOfStockProductFixture,
          deletedProductFixture,
        ],
      },
    });

    expect(screen.getByText("Coca Cola 2.25L")).toBeInTheDocument();
    expect(screen.getByText("Alfajor Triple")).toBeInTheDocument();
    expect(screen.queryByText("Yerba Mate 1kg")).not.toBeInTheDocument();
  });

  test("filtra por texto de búsqueda y categoría", () => {
    renderWithProviders(<ProductList />, {
      products: {
        products: [productFixture, outOfStockProductFixture],
      },
    });

    const searchInput = screen.getByPlaceholderText(/Ej\. Coca, Alfajor, Yerba/i);
    fireEvent.change(searchInput, { target: { value: "Alfajor" } });

    expect(screen.queryByText("Coca Cola 2.25L")).not.toBeInTheDocument();
    expect(screen.getByText("Alfajor Triple")).toBeInTheDocument();
  });

  test("deshabilita botón cuando no hay stock y llama addToCart y toggleFavorite", () => {
    const addToCart = vi.fn();
    const toggleFavorite = vi.fn();

    renderWithProviders(<ProductList />, {
      products: { products: [productFixture, outOfStockProductFixture] },
      cart: { addToCart },
      favorites: { toggleFavorite },
    });

    // const addButtons = screen.getAllByRole("button", { name: /Agregar/i });
    // fireEvent.click(addButtons[0]);
    // expect(addToCart).toHaveBeenCalledWith(productFixture);
    const addButtons = screen.getAllByRole("button", { name: /^Agregar$/i });
fireEvent.click(addButtons[0]);
expect(addToCart).toHaveBeenCalledWith(productFixture);

    const outOfStockBtn = screen.getByRole("button", { name: /Sin stock/i });
    expect(outOfStockBtn).toBeDisabled();

    const favButtons = screen.getAllByRole("button", {
      name: /Agregar a favoritos/i,
    });
    fireEvent.click(favButtons[0]);
    expect(toggleFavorite).toHaveBeenCalledWith(productFixture);
  });
});