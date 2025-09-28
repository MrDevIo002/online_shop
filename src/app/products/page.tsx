"use client";

import { useProducts } from "@/hooks/useProducts";
import { useAddToCart } from "@/hooks/useCart";
import { Product } from "@/types/product";

function ProductsPage() {
   const { data, isLoading, error } = useProducts();
   const addToCart = useAddToCart();

   if (isLoading) return <p>در حال بارگذاری...</p>;
   if (error instanceof Error) return <p>خطا: {error.message}</p>;

   return (
      <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4">
         {data?.map((product: Product) => (
            <div key={product.id} className="rounded-lg border p-4 shadow">
               <h2 className="font-bold">{product.name}</h2>
               <p>{product.price.toLocaleString()} تومان</p>
               <button
                  onClick={() =>
                     addToCart.mutate({ productId: product.id, quantity: 1 })
                  }
                  className="mt-2 rounded bg-blue-600 px-3 py-1 text-white"
               >
                  افزودن به سبد
               </button>
            </div>
         ))}
      </div>
   );
}

export default ProductsPage;
