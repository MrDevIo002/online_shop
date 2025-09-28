"use client";

import { useSession } from "next-auth/react";

export default function AdminPage() {
   const { data: session } = useSession();

   if (!session) return <p>باید وارد شوید.</p>;
   if (session.user.role !== "admin") return <p>شما ادمین نیستید!</p>;

   return <h1 className="text-2xl font-bold">خوش آمدی ادمین 🎉</h1>;
}
