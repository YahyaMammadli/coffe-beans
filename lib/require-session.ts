import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function requireAdmin() {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (session.user?.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return null;
}

export async function requireUser(): Promise<{ id: string; denied?: never } | { id?: never; denied: NextResponse }> {
    const session = await getServerSession(authOptions);
    if (!session?.user) return { denied: NextResponse.json({ error: "Войдите в аккаунт" }, { status: 401 }) };
    if (session.user.role !== "user") {
        return { denied: NextResponse.json({ error: "Данные администратора меняются в .env.local" }, { status: 403 }) };
    }
    return { id: session.user.id };
}
