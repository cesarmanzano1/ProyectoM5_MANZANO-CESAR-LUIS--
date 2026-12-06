// // src/services/products_service.ts
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  endAt,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  startAt,
  updateDoc,
  where,
  type DocumentSnapshot,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "../config/firebase";
import type { Product } from "../types/Product_types";

export type CreateProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;
export type UpdateProductInput = Partial<CreateProductInput>;

function mapProduct(document: DocumentSnapshot): Product {
  const data = document.data();
  if (!data) {
    throw new Error("Documento de producto inválido");
  }

  return {
    id: document.id,
    name: data.name ?? "",
    image: data.image ?? "",
    description: data.description ?? "",
    price: Number(data.price ?? 0),
    stock: Number(data.stock ?? 0),
    categoryId: data.categoryId ?? "mercaderia",
    createdAt: data.createdAt?.toDate(),
    updatedAt: data.updatedAt?.toDate(),
  };
}

const productsCollection = collection(db, "products");

export const getProducts = async (): Promise<Product[]> => {
  const snapshot = await getDocs(productsCollection);
  return snapshot.docs.map(mapProduct);
};

export const getProductById = async (
  productId: string,
): Promise<Product | null> => {
  const documentRef = doc(db, "products", productId);
  const snapshot = await getDoc(documentRef);
  if (!snapshot.exists()) return null;
  return mapProduct(snapshot);
};

export const createProduct = async (
  input: CreateProductInput,
): Promise<Product> => {
  const payload = {
    name: input.name.trim(),
    nameLower: input.name.trim().toLowerCase(),
    description: input.description.trim(),
    price: Number(input.price),
    stock: Number(input.stock),
    categoryId: input.categoryId ?? "mercaderia",
    image: input.image,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const docRef = await addDoc(productsCollection, payload);
  return {
    id: docRef.id,
    ...input,
    price: Number(input.price),
    stock: Number(input.stock),
  };
};

export const updateProduct = async (
  productId: string,
  input: UpdateProductInput,
): Promise<void> => {
  const docRef = doc(db, "products", productId);
  const updatePayload: Record<string, unknown> = {
    ...input,
    updatedAt: serverTimestamp(),
  };

  if (typeof input.name === "string") {
    updatePayload.name = input.name.trim();
    updatePayload.nameLower = input.name.trim().toLowerCase();
  }
  if (typeof input.description === "string") {
    updatePayload.description = input.description.trim();
  }
  if (typeof input.price === "number") {
    updatePayload.price = Number(input.price);
  }
  if (typeof input.stock === "number") {
    updatePayload.stock = Number(input.stock);
  }

  await updateDoc(docRef, updatePayload);
};

export const deleteProduct = async (productId: string): Promise<void> => {
  const docRef = doc(db, "products", productId);
  await deleteDoc(docRef);
};

export type ListProductsParams = {
  categoryId?: string | null;
  searchPrefix?: string;
  pageSize?: number;
  cursor?: DocumentSnapshot | null;
};

export type ListProductsResult = {
  items: Product[];
  lastDoc: DocumentSnapshot | null;
  hasNextPage: boolean;
};
/********************* */
export const moveProductToTrash = async (productId: string): Promise<void> => {
  const docRef = doc(db, "products", productId);
  await updateDoc(docRef, {
    isDeleted: true,
    updatedAt: serverTimestamp(),
  });
};

export const restoreProduct = async (productId: string): Promise<void> => {
  const docRef = doc(db, "products", productId);
  await updateDoc(docRef, {
    isDeleted: false,
    updatedAt: serverTimestamp(),
  });
};

export const permanentDeleteProduct = async (productId: string): Promise<void> => {
  const docRef = doc(db, "products", productId);
  await deleteDoc(docRef);
};
/*/**/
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
    constraints.push(orderBy("nameLower", "asc"));
    constraints.push(startAt(normalizedSearch));
    constraints.push(endAt(`${normalizedSearch}\uf8ff`));
  } else {
    constraints.push(orderBy("nameLower", "asc"));
  }

  if (cursor) {
    constraints.push(startAfter(cursor));
  }

  constraints.push(limit(pageSize + 1));

  const q = query(productsCollection, ...constraints);
  const snapshot = await getDocs(q);

  const hasNextPage = snapshot.docs.length > pageSize;
  const pageDocs = hasNextPage ? snapshot.docs.slice(0, pageSize) : snapshot.docs;
  const items = pageDocs.map(mapProduct);
  const lastDoc = pageDocs.length > 0 ? pageDocs[pageDocs.length - 1] : null;

  return { items, lastDoc, hasNextPage };
}