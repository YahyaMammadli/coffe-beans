"use client";

import { Link, usePathname } from "@/i18n/routing";
import { locales } from "@/i18n/locales";
import { useLocale, useTranslations } from "next-intl";

export function LocaleSwitcher() {
  const t = useTranslations("Header");
  const current = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("language")} className="flex gap-1 text-xs uppercase">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          aria-current={locale === current ? "true" : undefined}
          className={`rounded px-1.5 py-1 ${locale === current ? "bg-[#F9C06A] font-bold text-black" : "hover:text-[#F9C06A]"}`}
        >
          {locale}
        </Link>
      ))}
    </nav>
  );
}
