"use client";

import { Button } from "@/components/ui/button";
import { signOut, useSession } from "next-auth/react";
import { Link } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";

export function AuthStatus({ onNavigate }: { onNavigate?: () => void }) {
  const t = useTranslations("Header");
  const locale = useLocale();
  const { data: session, status } = useSession();

  if (status === "loading") return <div className="h-8 w-20" />;

  if (!session) {
    return (
      <div className="flex gap-2">
        <Button
          variant="outline"
          className="text-foreground"
          nativeButton={false}
          render={<Link href="/login" onClick={onNavigate} />}
        >
          {t("signIn")}
        </Button>
        <Button variant="primary" nativeButton={false} render={<Link href="/register" onClick={onNavigate} />}>
          {t("register")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-3">
      <Link href="/profile" onClick={onNavigate} className="font-playfair text-sm hover:underline">
        {session.user?.name}
      </Link>
      <Button variant="outline" className="text-foreground" onClick={() => signOut({ callbackUrl: `/${locale}` })}>
        {t("signOut")}
      </Button>
    </div>
  );
}
