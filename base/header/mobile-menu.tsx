"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MenuIcon } from "lucide-react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { AuthStatus } from "./auth-status";
import { useDialog } from "@/shared/store/dialog.store";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const t = useTranslations("Header");
  const { open, setOpen } = useDialog("mobile-menu");

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="outline" className="text-foreground" aria-label={t("openMenu")}><MenuIcon /></Button>} />
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle className="font-playfair text-2xl">{t("menu")}</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-1 flex-col gap-4 px-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-playfair text-lg"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="p-4">
          <AuthStatus onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
