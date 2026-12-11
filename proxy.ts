import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  const token = await getToken({ req: request });
  const { pathname, search } = request.nextUrl;

  if (pathname === "/posts" || pathname.startsWith("/posts/")) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  if (pathname === "/login" || pathname === "/register") {
    return token ? NextResponse.redirect(new URL("/profile", request.url)) : NextResponse.next();
  }

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith("/admin") && token.role !== "admin") {
    return NextResponse.redirect(new URL("/profile", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/posts/:path*", "/profile/:path*", "/login", "/register"],
};
