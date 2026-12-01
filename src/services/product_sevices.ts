// src/services/products_service.ts
import {
  collection,
  doc,
  endAt,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  startAt,
  where,
  type DocumentSnapshot,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "../config/firebase";
import type { Product } from "../types/Product_types";

// ===== TRANSFORMACIÓN DE DATOS =====
// Convierte un documento de Firestore en un Product:
// - Firestore no almacena el id dentro del documento.
// - Los Timestamp se convierten a Date.
function mapProduct(document: DocumentSnapshot): Product {
  const data = document.data();

  if (!data) {
    throw new Error("Documento de producto inválido");
  }

  return {
    id: document.id,
    name: data.name ?? "",
    nameLower: data.nameLower ?? (data.name ? String(data.name).toLowerCase() : ""),
    image: data.image ?? "",
    description: data.description ?? "",
    price: Number(data.price ?? 0),
    stock: Number(data.stock ?? 0),
    categoryId: data.categoryId,
    createdAt: data.createdAt?.toDate(),
    updatedAt: data.updatedAt?.toDate(),
  } as Product;
}

// ===== COLECCIÓN =====
const productsCollection = collection(db, "products");

// ===== OBTENER PRODUCTOS =====
export const getProducts = async (): Promise<Product[]> => {
  const snapshot = await getDocs(productsCollection);
  return snapshot.docs.map(mapProduct);
};

export const getProductById = async (
  productId: string,
): Promise<Product | null> => {
  const documentRef = doc(db, "products", productId);
  const snapshot = await getDoc(documentRef);

  if (!snapshot.exists()) {
    return null;
  }

  return mapProduct(snapshot);
};

// ===== FILTRADO, BÚSQUEDA, PAGINACIÓN Y ORDENAMIENTO =====
export type ListProductsParams = {
  categoryId?: string | null;
  searchPrefix?: string; // lowercase
  pageSize?: number;
  cursor?: DocumentSnapshot | null;
};

export type ListProductsResult = {
  items: Product[];
  lastDoc: DocumentSnapshot | null;
  hasNextPage: boolean;
};

export async function listProducts(
  params: ListProductsParams = {},
): Promise<ListProductsResult> {
  const { categoryId, searchPrefix, pageSize = 10, cursor } = params;
  const constraints: QueryConstraint[] = [];
  const normalizedSearch = searchPrefix?.trim().toLowerCase() ?? "";

  if (categoryId) {
    constraints.push(where("categoryId", "==", categoryId));
  }

  if (normalizedSearch) {
    // Requiere que los documentos tengan el campo `nameLower` en minúsculas
    constraints.push(orderBy("nameLower", "asc"));
    constraints.push(startAt(normalizedSearch));
    constraints.push(endAt(`${normalizedSearch}\uf8ff`));
  } else {
    constraints.push(orderBy("nameLower", "asc"));
  }

  if (cursor) {
    constraints.push(startAfter(cursor));
  }

  // Pedimos pageSize + 1 para saber si existe una página siguiente sin hacer otra consulta
  constraints.push(limit(pageSize + 1));

  const q = query(productsCollection, ...constraints);
  const snapshot = await getDocs(q);

  const hasNextPage = snapshot.docs.length > pageSize;
  const pageDocs = hasNextPage ? snapshot.docs.slice(0, pageSize) : snapshot.docs;
  const items = pageDocs.map(mapProduct);
  const lastDoc = pageDocs.length > 0 ? pageDocs[pageDocs.length - 1] : null;

  return {
    items,
    lastDoc,
    hasNextPage,
  };
}