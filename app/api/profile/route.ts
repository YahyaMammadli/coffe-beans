import { deleteAccountSchema, nameSchema } from "@/entities/profile/schema/profile.schema";
import { requireUser } from "@/lib/require-session";
import { deleteUser, updateUserName } from "@/lib/users";
import { NextResponse } from "next/server";

export async function PATCH(request: Request) {
    const { id, denied } = await requireUser();
    if (denied) return denied;

    const parsed = nameSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "Проверьте имя" }, { status: 400 });

    const user = await updateUserName(id, parsed.data.name);
    if (!user) return NextResponse.json({ error: "Аккаунт не найден" }, { status: 404 });
    return NextResponse.json(user);
}

export async function DELETE(request: Request) {
    const { id, denied } = await requireUser();
    if (denied) return denied;

    const parsed = deleteAccountSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ error: "Введите пароль" }, { status: 400 });

    const result = await deleteUser(id, parsed.data.password);
    if (result === "wrong-password") return NextResponse.json({ error: "Неверный пароль" }, { status: 400 });
    if (result === "not-found") return NextResponse.json({ error: "Аккаунт не найден" }, { status: 404 });
    return NextResponse.json({ ok: true });
}
