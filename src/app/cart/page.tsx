"use client";

import {
   useCart,
   useRemoveFromCart,
   useUpdateCartQuantity,
} from "@/hooks/useCart";

function CartPage() {
   const { data, isLoading, error } = useCart();
   const removeFromCart = useRemoveFromCart();
   const updateQty = useUpdateCartQuantity();

   if (isLoading) return <p>در حال بارگذاری...</p>;
   if (error instanceof Error) return <p>خطا: {error.message}</p>;
   if (!data?.length) return <p>سبد خرید خالی است</p>;

   const total = data.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
   );

   return (
      <div className="mx-auto max-w-2xl p-4">
         <h1 className="mb-4 text-xl font-bold">سبد خرید شما</h1>
         <ul className="space-y-3">
            {data.map((item) => (
               <li
                  key={item.id}
                  className="flex items-center justify-between rounded border p-3"
               >
                  <div>
                     <p className="font-semibold">{item.name}</p>
                     <p className="text-sm text-gray-600">
                        {item.price.toLocaleString()} تومان
                     </p>
                     <div className="mt-2 flex items-center gap-2">
                        <button
                           onClick={() =>
                              updateQty.mutate({
                                 productId: item.productId,
                                 quantity: Math.max(0, item.quantity - 1),
                              })
                           }
                           className="rounded border px-2"
                        >
                           −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                           onClick={() =>
                              updateQty.mutate({
                                 productId: item.productId,
                                 quantity: item.quantity + 1,
                              })
                           }
                           className="rounded border px-2"
                        >
                           +
                        </button>
                     </div>
                  </div>

                  <div className="flex items-center gap-3">
                     <p className="font-bold">
                        {(item.price * item.quantity).toLocaleString()} تومان
                     </p>
                     <button
                        onClick={() => removeFromCart.mutate(item.productId)}
                        className="rounded bg-red-500 px-2 py-1 text-white"
                     >
                        حذف
                     </button>
                  </div>
               </li>
            ))}
         </ul>

         <div className="mt-6 text-right font-bold">
            جمع کل: {total.toLocaleString()} تومان
         </div>
      </div>
   );
}

export default CartPage;
