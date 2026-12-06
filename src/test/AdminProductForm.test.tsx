// src/test/AdminProductForm.test.tsx
import { beforeEach, describe, expect, test, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { AdminProductForm } from "../componets/admin/AdminProductForm";
import * as uploadService from "../services/upload.service";
import { renderWithProviders } from "./renderWithProviders";

describe("AdminProductForm", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    if (!URL.createObjectURL) {
      URL.createObjectURL = vi.fn(() => "blob:http://localhost/preview");
    } else {
      vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:http://localhost/preview");
    }
  });

  test("muestra error si el nombre está vacío o el precio es inválido", () => {
    renderWithProviders(<AdminProductForm />);

    fireEvent.click(screen.getByRole("button", { name: /Crear producto/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /El nombre es obligatorio/i,
    );
  });

  test("sube imagen y llama a addProduct con datos válidos", async () => {
    const uploadSpy = vi
      .spyOn(uploadService, "uploadImage")
      .mockResolvedValue("https://cdn.fake/nuevo.png");
    const addProduct = vi.fn().mockResolvedValue({});

    const { container } = renderWithProviders(<AdminProductForm />, {
      products: { addProduct },
    });

    const inputs = container.querySelectorAll("input");
    const nameInput = inputs[0] as HTMLInputElement;
    const priceInput = inputs[1] as HTMLInputElement;
    const stockInput = inputs[2] as HTMLInputElement;
    const fileInput = inputs[3] as HTMLInputElement;

    fireEvent.change(nameInput, { target: { value: "Sprite 1.5L" } });
    fireEvent.change(priceInput, { target: { value: "1800" } });
    fireEvent.change(stockInput, { target: { value: "15" } });

    const file = new File(["img"], "sprite.png", { type: "image/png" });
    fireEvent.change(fileInput, { target: { files: [file] } });

    fireEvent.click(screen.getByRole("button", { name: /Crear producto/i }));

    await waitFor(() => {
      expect(uploadSpy).toHaveBeenCalledWith(file);
      expect(addProduct).toHaveBeenCalledWith({
        name: "Sprite 1.5L",
        description: "",
        price: 1800,
        stock: 15,
        categoryId: "mercaderia",
        image: "https://cdn.fake/nuevo.png",
      });
    });
  });
});