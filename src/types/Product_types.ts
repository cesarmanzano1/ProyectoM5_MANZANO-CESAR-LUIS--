//src/types/Product_types.ts
export interface Product {
  id: string;
  name: string;
  image: string;
  description: string;
  price: number;
  stock: number;
  categoryId?: string;
  createdAt?: Date;
  isDeleted?: boolean;
  updatedAt?: Date;
}