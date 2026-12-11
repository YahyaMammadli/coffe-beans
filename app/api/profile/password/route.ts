import { changePasswordSchema } from "@/entities/profile/schema/profile.schema";
import { requireUser } from "@/lib/require-session";
import { changeUserPassword } from "@/lib/users";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const { id, denied } = await requireUser();
    if (denied) return denied;

    const parsed = changePasswordSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "Проверьте поля формы" }, { status: 400 });

    const result = await changeUserPassword(id, parsed.data.currentPassword, parsed.data.newPassword);
    if (result === "wrong-password") return NextResponse.json({ error: "Текущий пароль неверный" }, { status: 400 });
    if (result === "not-found") return NextResponse.json({ error: "Аккаунт не найден" }, { status: 404 });
    return NextResponse.json({ ok: true });
}
