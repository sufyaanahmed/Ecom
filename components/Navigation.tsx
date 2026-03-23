"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/collections/abayas", label: "Abayas" },
  { href: "/collections/burqas", label: "Burqas" },
  { href: "/collections/pakistani-dresses", label: "Pakistani Dresses" },
  { href: "/collections/new-arrivals", label: "New Arrivals" },
  { href: "/collections", label: "Collections" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#fbfbe2]/70 backdrop-blur-xl shadow-sm">
      <div className="flex justify-between items-center px-8 py-4 max-w-[1440px] mx-auto w-full">
        <Link
          href="/"
          className="text-2xl font-bold tracking-widest text-primary font-headline"
        >
          SULTANATE
        </Link>

        <div className="hidden md:flex items-center gap-8 font-headline font-medium tracking-tight">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive
                    ? "text-primary border-b-2 border-tertiary pb-1"
                    : "text-on-surface-variant hover:text-primary transition-colors"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-6">
          <button className="hover:bg-white/20 transition-all duration-300 scale-95 active:scale-90 p-2 rounded-full">
            <span className="material-symbols-outlined text-primary">
              shopping_bag
            </span>
          </button>
          <button className="hover:bg-white/20 transition-all duration-300 scale-95 active:scale-90 p-2 rounded-full">
            <span className="material-symbols-outlined text-primary">
              person
            </span>
          </button>
          <button className="md:hidden hover:bg-white/20 transition-all duration-300 p-2 rounded-full">
            <span className="material-symbols-outlined text-primary">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
