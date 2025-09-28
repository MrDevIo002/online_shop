import { addToCart, getCart, removeFromCart, updateCartQuantity } from "@/lib/api/cart";
import { CartItem } from "@/types/cart";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useCart() {
   return useQuery<CartItem[]>({
      queryKey: ["cart"],
      queryFn: getCart,
   });
}

export function useAddToCart() {
   const queryClient = useQueryClient();
   return useMutation({
      mutationFn: (vars: { productId: string; quantity: number }) =>
         addToCart(vars.productId, vars.quantity),

      onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: ["cart"] });
      },
   });
}

export function useRemoveFromCart() {
   const queryClient = useQueryClient();
   return useMutation({
      mutationFn: (productId: string) => removeFromCart(productId),
      onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: ["cart"] });
      },
   });
}

export function useUpdateCartQuantity() {
   const queryClient = useQueryClient();
   return useMutation({
      mutationFn: (vars: { productId: string; quantity: number }) =>
         updateCartQuantity(vars.productId, vars.quantity),
      onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: ["cart"] });
      },
   });
}
