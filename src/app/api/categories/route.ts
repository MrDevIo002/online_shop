import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
   const categories = await prisma.category.findMany();
   return NextResponse.json(categories);
}

// Create category just by Admin
export async function POST(req: Request) {
   const session = await getServerSession(authOptions);
   if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "دسترسی غیره مجاز" }, { status: 403 });
   }

   const { name } = await req.json();
   const category = await prisma.category.create({ data: { name } });
   return NextResponse.json(category);
}
