import { prisma } from "@/lib/prisma";
import bcryptjs from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
   const { name, email, password, role } = await req.json();

   const hashedPassword = await bcryptjs.hash(password, 10);

   const user = await prisma.user.create({
      data: {
         name,
         email,
         password: hashedPassword,
         role: role || "user",
      },
   });

   return NextResponse.json({
      id: user.id,
      email: user.email,
      role: user.role,
   });
}
