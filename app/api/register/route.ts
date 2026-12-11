import { registerSchema } from "@/entities/auth/schema/auth.schema";
import { createUser } from "@/lib/users";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const parsed = registerSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "Проверьте поля формы" }, { status: 400 });

    const { name, email, password } = parsed.data;
    const isAdminEmail = email.toLowerCase() === process.env.ADMIN_EMAIL?.toLowerCase();
    const user = isAdminEmail ? null : await createUser({ name, email, password });
    if (!user) return NextResponse.json({ error: "Этот email уже зарегистрирован" }, { status: 409 });

    return NextResponse.json({ id: user.id }, { status: 201 });
}
