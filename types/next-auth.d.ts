import type { DefaultSession } from "next-auth";

type Role = "admin" | "user";

declare module "next-auth" {
  interface User {
    role: Role;
  }
  interface Session {
    user?: DefaultSession["user"] & { id: string; role: Role };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: Role;
  }
}
