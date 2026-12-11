import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { loginSchema } from "@/entities/auth/schema/auth.schema";
import { findUserById, verifyUser } from "@/lib/users";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;

        const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env;
        if (ADMIN_EMAIL && email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
          if (!ADMIN_PASSWORD || password !== ADMIN_PASSWORD) return null;
          return { id: "admin", name: ADMIN_NAME ?? "Admin", email: ADMIN_EMAIL, role: "admin" as const };
        }

        const user = await verifyUser(email, password);
        return user ? { id: user.id, name: user.name, email: user.email, role: "user" as const } : null;
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) token.role = user.role;
      if (trigger === "update" && token.role === "user" && token.sub) {
        const fresh = await findUserById(token.sub);
        if (fresh) token.name = fresh.name;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = token.role ?? "user";
      }
      return session;
    },
  },
};
