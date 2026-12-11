import { AuthStatus } from "@/base/header/auth-status";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function AdminUser() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  if (session.user?.role !== "admin") redirect("/profile");

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 px-6 pb-4 text-white">
      <p>
        Привет, {session.user.name}! <span className="text-white/60">{session.user.email}</span>
      </p>
      <div className="flex items-center gap-4">
        <Link href="/" className="text-sm underline underline-offset-4">На сайт</Link>
        <AuthStatus />
      </div>
    </div>
  );
}
