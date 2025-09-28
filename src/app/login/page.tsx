"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");

   async function handleLogin(e: React.FormEvent) {
      e.preventDefault();
      await signIn("credentials", {
         email,
         password,
         callbackUrl: "/",
      });
   }

   return (
      <form onSubmit={handleLogin} className="p-6 max-w-sm mx-auto">
         <input
            type="email"
            placeholder="ایمیل"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 mb-2 w-full"
         />
         <input
            type="password"
            placeholder="رمز عبور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 mb-2 w-full"
         />
         <button type="submit" className="bg-blue-600 text-white px-4 py-2">
            ورود
         </button>
      </form>
   );
}
