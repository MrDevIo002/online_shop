import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/route";

// Get product by Id
export async function GET({ params }: { params: { id: string } }) {
   const product = await prisma.product.findUnique({
      where: { id: params.id },
      include: { category: true },
   });

   if (!product)
      return NextResponse.json({ error: "محصولی یافت نشد" }, { status: 404 });

   return NextResponse.json(product);
}

// Update product just by Admin
export async function PUT(
   req: Request,
   { params }: { params: { id: string } }
) {
   const session = await getServerSession(authOptions);
   if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "دستررسی غیره مجاز" }, { status: 403 });
   }

   const data = await req.json();
   const update = await prisma.product.update({
      where: { id: params.id },
      data,
   });

   return NextResponse.json(update);
}

// Delete product just by Admin
export async function DELETE({ params }: { params: { id: string } }) {
   const session = await getServerSession(authOptions);
   if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "دستررسی غیره مجاز" }, { status: 403 });
   }

   await prisma.product.delete({ where: { id: params.id } });
   return NextResponse.json({ message: "حذف شد" });
}
