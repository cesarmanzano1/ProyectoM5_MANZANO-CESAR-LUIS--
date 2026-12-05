// src/components/admin/AdminProductForm.tsx
import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useProducts } from "../../contexts/producto/useProducts";
import { getProductById } from "../../services/product_sevices";
import { uploadImage } from "../../services/upload.service";
import { Button } from "../../ui/Button";

interface ProductFields {
  name: string;
  description: string;
  price: string;
  stock: string;
  categoryId: string;
  image: string;
}

interface ProductFormState {
  fields: ProductFields;
  submitting: boolean;
  error: string | null;
}

const initialState: ProductFormState = {
  fields: {
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "mercaderia",
    image: "",
  },
  submitting: false,
  error: null,
};

export const AdminProductForm = () => {
  const navigate = useNavigate();
  const { id: productId } = useParams<{ id: string }>();
  const isEditing = Boolean(productId);

  const { addProduct, editProduct } = useProducts();

  const [state, setState] = useState<ProductFormState>(initialState);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");

  // CARGAR PRODUCTO SI EDITAMOS
  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        const product = await getProductById(productId);
        if (!product) return;

        setState((prev) => ({
          ...prev,
          fields: {
            ...prev.fields,
            name: product.name ?? "",
            description: product.description ?? "",
            price: String(product.price ?? ""),
            stock: String(product.stock ?? ""),
            categoryId: product.categoryId ?? "mercaderia",
            image: product.image ?? "",
          },
        }));
        setPreviewUrl(product.image ?? "");
      } catch (err) {
        setState((prev) => ({
          ...prev,
          error:
            err instanceof Error
              ? err.message
              : "Error al cargar el producto",
        }));
      }
    };

    fetchProduct();
  }, [productId]);

  const handleFieldChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setState((prev) => ({
      ...prev,
      error: null,
      fields: {
        ...prev.fields,
        [name]: value,
      },
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);

    if (file) {
      const localPreview = URL.createObjectURL(file);
      setPreviewUrl(localPreview);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, description, price, stock, categoryId, image } = state.fields;

    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    if (!name.trim()) {
      setState((prev) => ({ ...prev, error: "El nombre es obligatorio." }));
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setState((prev) => ({ ...prev, error: "Ingresá un precio válido mayor a 0." }));
      return;
    }
    if (Number.isNaN(parsedStock) || parsedStock < 0) {
      setState((prev) => ({ ...prev, error: "Ingresá un stock válido (0 o mayor)." }));
      return;
    }
    if (!selectedFile && !image.trim()) {
      setState((prev) => ({ ...prev, error: "Seleccioná una imagen o ingresá una URL." }));
      return;
    }

    setState((prev) => ({ ...prev, submitting: true, error: null }));

    try {
      let finalImageUrl = image.trim();

      if (selectedFile) {
        finalImageUrl = await uploadImage(selectedFile);
      }

      const payload = {
        name: name.trim(),
        description: description.trim(),
        price: parsedPrice,
        stock: parsedStock,
        categoryId,
        image: finalImageUrl,
      };

      if (isEditing && productId) {
        await editProduct(productId, payload);
      } else {
        await addProduct(payload);
      }

      navigate("/admin/products", { replace: true });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        submitting: false,
        error:
          err instanceof Error
            ? err.message
            : "Error al guardar el producto",
      }));
    }
  };

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
      <h1>{isEditing ? "Editar Producto" : "Nuevo Producto"}</h1>

      {state.error && (
        <div
          role="alert"
          className="my-4 rounded-xl border border-red-400 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-500"
        >
          {state.error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-bold">Nombre *</label>
          <input
            type="text"
            name="name"
            value={state.fields.name}
            onChange={handleFieldChange}
            placeholder="Ej. Coca Cola 2.25L"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-bold">Precio *</label>
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              value={state.fields.price}
              onChange={handleFieldChange}
              placeholder="2500"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold">Stock *</label>
            <input
              type="number"
              name="stock"
              min="0"
              value={state.fields.stock}
              onChange={handleFieldChange}
              placeholder="20"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold">Categoría</label>
            <select
              name="categoryId"
              value={state.fields.categoryId}
              onChange={handleFieldChange}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm"
            >
              <option value="gaseosas">Gaseosas</option>
              <option value="golosinas">Golosinas</option>
              <option value="mercaderia">Mercadería</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold">Descripción</label>
          <textarea
            name="description"
            rows={3}
            value={state.fields.description}
            onChange={handleFieldChange}
            placeholder="Detalle del producto..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold">
            Imagen (JPEG, PNG o WEBP)
          </label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-sm"
          />

          {previewUrl && (
            <div className="mt-3 flex h-36 w-36 items-center justify-center rounded-xl border border-[var(--border)] bg-white p-2">
              <img
                src={previewUrl}
                alt="Vista previa"
                className="h-full w-full object-contain"
              />
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/products")}
          >
            Cancelar
          </Button>
          <Button type="submit" loading={state.submitting}>
            {isEditing ? "Guardar cambios" : "Crear producto"}
          </Button>
        </div>
      </form>
    </section>
  );
};