"use client";

import useCartStore from "@/shared/store/cart.store";
import { ShoppingCartIcon } from "lucide-react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthStatus } from "./auth-status";
import { MobileMenu } from "./mobile-menu";

export default function Header() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/users", label: "Our Team" },
    ...(session ? [{ href: "/profile", label: "Profile" }] : []),
    { href: "/admin", label: "Admin" },
  ];

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const transparent = pathname === "/" && !scrolled;

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 flex items-center justify-between gap-4 px-6 py-3 text-white transition-colors lg:px-10 ${transparent ? "bg-transparent" : "bg-[#1e1612]/95 shadow-md"}`}
    >
      <Link href="/" className="shrink-0">
        <Image src="/logo.png" alt="logo" width={135} height={100} />
      </Link>

      <nav className="hidden gap-6 lg:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={`font-playfair text-sm whitespace-nowrap hover:text-[#F9C06A] ${isActive(link.href) ? "text-[#F9C06A] underline underline-offset-8" : ""}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <Link href="/cart" className="relative p-1 hover:text-[#F9C06A]" aria-label={`Корзина: ${cartCount}`}>
          <ShoppingCartIcon className="size-6" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F9C06A] px-1 text-xs font-bold text-black">
              {cartCount}
            </span>
          )}
        </Link>
        <div className="hidden lg:block">
          <AuthStatus />
        </div>
        <div className="lg:hidden">
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
