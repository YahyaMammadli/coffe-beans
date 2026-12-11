"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginSchema } from "../schema/auth.schema";
import { PasswordInput } from "./password-input";

export function LoginForm() {
  const id = useId();
  const [authError, setAuthError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginSchema) => {
    setAuthError("");
    const result = await signIn("credentials", { ...data, redirect: false });
    if (!result?.ok || result.error) {
      setAuthError("Неверный email или пароль");
      return;
    }

    const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
    const target = new URL(callbackUrl ?? "/profile", window.location.origin);
    window.location.assign(target.origin === window.location.origin ? target.href : "/profile");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full max-w-sm rounded-lg border-2 border-white p-6 text-white"
    >
      <h1 className="font-playfair text-3xl">Login</h1>
      <p className="mt-2 mb-6 text-sm text-white/60">Welcome back! Sign in to your account</p>

      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <Label htmlFor={`${id}-email`}>Email</Label>
          <Input
            {...register("email")}
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            className="text-white"
          />
          <FieldError errors={[errors.email]} />
        </Field>

        <Field data-invalid={!!errors.password}>
          <Label htmlFor={`${id}-password`}>Password</Label>
          <PasswordInput
            {...register("password")}
            id={`${id}-password`}
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            className="text-white"
          />
          <FieldError errors={[errors.password]} />
        </Field>

        {authError && <FieldError>{authError}</FieldError>}

        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Login"}
        </Button>
      </FieldGroup>

      <p className="mt-6 text-center text-sm text-white/60">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-white underline underline-offset-4">
          Register
        </Link>
      </p>
    </form>
  );
}
