import { RegisterForm } from "@/entities/auth/ui/register-form";

export const metadata = {
  title: "Coffee Shop | Register",
  description: "Register Page",
};

export default function RegisterPage() {
  return (
    <main className="dark flex min-h-screen items-center justify-center bg-background px-4 py-24 text-foreground">
      <RegisterForm />
    </main>
  );
}
