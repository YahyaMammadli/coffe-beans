import { LoginForm } from "@/entities/auth/ui/login-form";

export const metadata = {
  title: "Coffee Shop | Login",
  description: "Login Page",
};

export default function LoginPage() {
  return (
    <main className="dark flex min-h-screen items-center justify-center bg-background px-4 py-24 text-foreground">
      <LoginForm />
    </main>
  );
}
