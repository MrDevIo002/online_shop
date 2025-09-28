import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
   const products = await prisma.product.findMany({
      include: { category: true },
   });
   return NextResponse.json(products);
}

// Create product just by Admin
export async function POST(req: Request) {
   const session = await getServerSession(authOptions);
   if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "دسترسی غیره مجاز" }, { status: 403 });
   }

   const data = await req.json();
   const product = await prisma.product.create({ data });
   return NextResponse.json(product);
}
