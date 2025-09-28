import Link from "next/link";

type TnavLinks = {
   title: string;
   link: string;
};

const navLinks: TnavLinks[] = [
   { title: "خانه", link: "/" },
   { title: "سبد خرید", link: "/cart" },
   { title: "ورود", link: "/login" },
];

function NavBar() {
   return (
      <div className="flex justify-between bg-white p-4 shadow">
         <Link href="/" className="text-lg font-bold">
            🛒 فروشگاه من
         </Link>
         <nav className="flex flex-row-reverse items-center gap-6">
            {navLinks.map((link, i) => (
               <Link key={i} href={link.link}>
                  {link.title}
               </Link>
            ))}
         </nav>
      </div>
   );
}

export default NavBar;
