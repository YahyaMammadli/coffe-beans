import { SignOutButton } from "@/components/pages/profile/sign-out-button";
import { Button } from "@/components/ui/button";
import { CartSummary } from "@/entities/profile/ui/cart-summary";
import { DeleteAccount } from "@/entities/profile/ui/delete-account";
import { NameForm } from "@/entities/profile/ui/name-form";
import { PasswordForm } from "@/entities/profile/ui/password-form";
import { ProfileSection } from "@/entities/profile/ui/profile-section";
import { authOptions } from "@/lib/auth";
import { findUserById } from "@/lib/users";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Profile() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login?callbackUrl=%2Fprofile");

  const isAdmin = session.user.role === "admin";
  const account = isAdmin ? null : await findUserById(session.user.id);
  if (!isAdmin && !account) redirect("/api/auth/signout");

  const name = account?.name ?? session.user.name ?? "";
  const email = account?.email ?? session.user.email ?? "";
  const since = account?.createdAt
    ? new Date(account.createdAt).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })
    : null;

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="h-fit rounded-lg border border-white/20 p-6 lg:sticky lg:top-28">
        <div className="flex size-16 items-center justify-center rounded-full bg-[#F9C06A] font-playfair text-3xl text-black">
          {name.charAt(0).toUpperCase()}
        </div>
        <h1 className="mt-4 font-playfair text-3xl break-words">{name}</h1>
        <p className="text-sm break-all text-white/60">{email}</p>
        <dl className="mt-6 space-y-3 text-sm">
          <div>
            <dt className="text-white/60">Роль</dt>
            <dd>{isAdmin ? "Администратор" : "Пользователь"}</dd>
          </div>
          {since && (
            <div>
              <dt className="text-white/60">Аккаунт создан</dt>
              <dd>{since}</dd>
            </div>
          )}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          {isAdmin && (
            <Button variant="primary" nativeButton={false} render={<Link href="/admin" />}>
              Админка
            </Button>
          )}
          <SignOutButton />
        </div>
      </aside>

      <div className="space-y-6">
        <ProfileSection title="Корзина" description="Товары сохраняются в этом браузере">
          <CartSummary />
        </ProfileSection>

        {isAdmin ? (
          <ProfileSection title="Настройки аккаунта">
            <p className="text-sm text-white/70">
              Имя, email и пароль администратора задаются в файле .env.local. Чтобы их поменять, измените файл и перезапустите сервер.
            </p>
          </ProfileSection>
        ) : (
          <>
            <ProfileSection title="Личные данные" description="Имя видно в шапке сайта">
              <NameForm name={name} />
            </ProfileSection>
            <ProfileSection title="Пароль" description="Минимум 8 символов, одна заглавная буква и одна цифра">
              <PasswordForm />
            </ProfileSection>
            <ProfileSection title="Удаление аккаунта">
              <DeleteAccount />
            </ProfileSection>
          </>
        )}
      </div>
    </div>
  );
}
