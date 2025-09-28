import { Product } from "@/types/product";
import { api } from "./api";

export async function getProducts(): Promise<Product[]> {
   const res = await api.get<Product[]>("/products");
   return res.data;
}

export async function getProductById(id: string): Promise<Product> {
   const res = await api.get<Product>(`/products/${id}`);
   return res.data;
}

export async function createProduct(
   data: Omit<Product, "id">,
): Promise<Product> {
   const res = await api.post<Product>("/products", data);
   return res.data;
}

export async function updateProduct(
   id: string,
   data: Partial<Product>,
): Promise<Product> {
   const res = await api.put<Product>(`/products/${id}`, data);
   return res.data;
}

export async function deleteProduct(id: string): Promise<{ success: boolean }> {
   const res = await api.delete<{ success: boolean }>(`/products/${id}`);
   return res.data;
}
