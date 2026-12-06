// src/test/AdminTrashView.test.tsx
import { describe, expect, test, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { AdminTrashView } from "../componets/admin/AdminTrashView";
import { renderWithProviders } from "./renderWithProviders";
import { deletedProductFixture } from "./fixtures";

describe("AdminTrashView", () => {
  test("restaura un producto desde la papelera", async () => {
    const restoreFromTrash = vi.fn().mockResolvedValue(undefined);

    renderWithProviders(<AdminTrashView />, {
      products: {
        products: [deletedProductFixture],
        restoreFromTrash,
      },
    });

    fireEvent.click(screen.getByRole("button", { name: /Restaurar/i }));

    await waitFor(() => {
      expect(restoreFromTrash).toHaveBeenCalledWith(deletedProductFixture.id);
    });
  });

  test("abre modal de confirmación y borra permanentemente", async () => {
    const deleteProductPermanently = vi.fn().mockResolvedValue(undefined);

    renderWithProviders(<AdminTrashView />, {
      products: {
        products: [deletedProductFixture],
        deleteProductPermanently,
      },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Borrar permanentemente/i }),
    );
    expect(
      screen.getByText(/Confirmar eliminación permanente/i),
    ).toBeInTheDocument();

    const confirmButtons = screen.getAllByRole("button", {
      name: /Borrar permanentemente/i,
    });
    fireEvent.click(confirmButtons[confirmButtons.length - 1]);

    await waitFor(() => {
      expect(deleteProductPermanently).toHaveBeenCalledWith(
        deletedProductFixture.id,
      );
    });
  });
});