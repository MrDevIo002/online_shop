import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

type Params = { params: { productId: string } };

// PATCH: تغییر تعداد محصول در سبد
// body: { quantity: number }
export async function PATCH(req: Request, { params }: Params) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  const { quantity } = await req.json();
  if (!Number.isInteger(quantity) || quantity < 0) {
    return NextResponse.json({ error: "تعداد وارد شده معتبر نیست" }, { status: 400 });
  }

  const cart = await prisma.cart.findUnique({ where: { userId: session.user.id } });
  if (!cart) return NextResponse.json({ error: "سبد خرید پیدا نشد" }, { status: 404 });

  const product = await prisma.product.findUnique({ where: { id: params.productId } });
  if (!product) return NextResponse.json({ error: "محصول پیدا نشد" }, { status: 404 });

  // اگر quantity صفر شد، آیتم حذف می‌شود
  if (quantity === 0) {
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id, productId: params.productId },
    });
    return NextResponse.json({ success: true, message: "محصول از سبد حذف شد" });
  }

  // محدودیت تعداد بر اساس موجودی
  if (quantity > product.stock) {
    return NextResponse.json(
      { error: `تعداد وارد شده بیشتر از موجودی محصول است (حداکثر ${product.stock})` },
      { status: 409 }
    );
  }

  const item = await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId: cart.id, productId: params.productId } },
    update: { quantity },
    create: { cartId: cart.id, productId: params.productId, quantity },
    include: { product: true },
  });

  return NextResponse.json({
    id: item.id,
    productId: item.productId,
    name: item.product.name,
    price: item.product.price,
    quantity: item.quantity,
    message: "تعداد محصول با موفقیت به‌روز شد",
  });
}

// DELETE: حذف محصول از سبد
export async function DELETE(req: Request, { params }: Params) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  }

  const cart = await prisma.cart.findUnique({ where: { userId: session.user.id } });
  if (!cart) return NextResponse.json({ success: true });

  await prisma.cartItem.deleteMany({
    where: { cartId: cart.id, productId: params.productId },
  });

  return NextResponse.json({ success: true, message: "محصول از سبد خرید حذف شد" });
}
