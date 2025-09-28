import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

// ✅ گرفتن یا ساختن کارت اختصاصی کاربر
async function getOrCreateCart(userId: string) {
   let cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
         items: {
            include: {
               product: true,
            },
         },
      },
   });

   if (!cart) {
      cart = await prisma.cart.create({
         data: { userId },
         include: {
            items: {
               include: {
                  product: true,
               },
            },
         },
      });
   }

   return cart;
}

// ✅ دریافت سبد خرید (GET /api/cart)
export async function GET() {
   const session = await getServerSession(authOptions);

   if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
   }

   const cart = await getOrCreateCart(session.user.id);
   return NextResponse.json(cart);
}

// ✅ افزودن محصول به سبد (POST /api/cart)
export async function POST(req: Request) {
   const session = await getServerSession(authOptions);

   if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
   }

   const { productId, quantity } = await req.json();

   if (!productId || !quantity) {
      return NextResponse.json(
         { error: "productId and quantity are required" },
         { status: 400 },
      );
   }

   const cart = await getOrCreateCart(session.user.id);

   // بررسی وجود آیتم
   const existingItem = await prisma.cartItem.findFirst({
      where: {
         cartId: cart.id,
         productId,
      },
   });

   if (existingItem) {
      // افزایش تعداد
      const updatedItem = await prisma.cartItem.update({
         where: { id: existingItem.id },
         data: { quantity: existingItem.quantity + quantity },
         include: { product: true },
      });
      return NextResponse.json(updatedItem);
   }

   // ساخت آیتم جدید
   const newItem = await prisma.cartItem.create({
      data: {
         cartId: cart.id,
         productId,
         quantity,
      },
      include: { product: true },
   });

   return NextResponse.json(newItem);
}

// ✅ حذف محصول از سبد (DELETE /api/cart/:productId)
export async function DELETE(req: Request) {
   const session = await getServerSession(authOptions);

   if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
   }

   const { searchParams } = new URL(req.url);
   const productId = searchParams.get("productId");

   if (!productId) {
      return NextResponse.json(
         { error: "productId is required" },
         { status: 400 },
      );
   }

   const cart = await getOrCreateCart(session.user.id);

   await prisma.cartItem.deleteMany({
      where: {
         cartId: cart.id,
         productId,
      },
   });

   return NextResponse.json({ success: true });
}
