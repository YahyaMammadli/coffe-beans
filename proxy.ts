import { routing } from "@/i18n/routing";
import { hasLocale } from "next-intl";
import createMiddleware from "next-intl/middleware";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const segment = pathname.split("/")[1];
  if (!hasLocale(routing.locales, segment)) return intlMiddleware(request);

  const prefix = `/${segment}`;
  const path = pathname.slice(prefix.length) || "/";
  const redirectTo = (target: string) => NextResponse.redirect(new URL(prefix + target, request.url));
  const token = await getToken({ req: request });

  if (path === "/login" || path === "/register") {
    return token ? redirectTo("/profile") : intlMiddleware(request);
  }

  if (path === "/posts" || path.startsWith("/posts/")) return redirectTo("/admin");

  const isAdminPage = path === "/admin" || path.startsWith("/admin/");
  const isProfilePage = path === "/profile" || path.startsWith("/profile/");

  if ((isAdminPage || isProfilePage) && !token) {
    const loginUrl = new URL(`${prefix}/login`, request.url);
    loginUrl.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  if (isAdminPage && token?.role !== "admin") return redirectTo("/profile");

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
