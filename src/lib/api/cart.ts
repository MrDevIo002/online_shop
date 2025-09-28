import { CartItem } from "@/types/cart";
import { api } from "./api";

export async function getCart(): Promise<CartItem[]> {
   const res = await api.get<CartItem[]>("/cart");
   return res.data;
}

export async function addToCart(
   productId: string,
   quantity: number,
): Promise<CartItem> {
   const res = await api.post<CartItem>("/cart", { productId, quantity });
   return res.data;
}

export async function removeFromCart(
   productId: string,
): Promise<{ success: boolean }> {
   const res = await api.delete<{ success: boolean }>(`/cart/${productId}`);
   return res.data;
}

export async function updateCartQuantity(
   productId: string,
   quantity: number,
): Promise<CartItem | { success: true }> {
   const res = await api.patch<CartItem | { success: true }>(
      `/cart/${productId}`,
      { quantity },
   );
   return res.data;
}
