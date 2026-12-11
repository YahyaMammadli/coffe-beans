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
import { registerSchema, type RegisterSchema } from "../schema/auth.schema";
import { PasswordInput } from "./password-input";

export function RegisterForm() {
  const id = useId();
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterSchema) => {
    setServerError("");
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch(() => null);

    if (!response?.ok) {
      const body = await response?.json().catch(() => null);
      setServerError(body?.error ?? "Не удалось создать аккаунт");
      return;
    }

    const result = await signIn("credentials", { email: data.email, password: data.password, redirect: false });
    window.location.assign(result?.ok && !result.error ? "/profile" : "/login");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full max-w-sm rounded-lg border-2 border-white p-6 text-white"
    >
      <h1 className="font-playfair text-3xl">Register</h1>
      <p className="mt-2 mb-6 text-sm text-white/60">Create your account</p>

      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input
            {...register("name")}
            id={`${id}-name`}
            autoComplete="name"
            aria-invalid={!!errors.name}
            className="text-white"
          />
          <FieldError errors={[errors.name]} />
        </Field>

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
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            className="text-white"
          />
          <FieldError errors={[errors.password]} />
        </Field>

        <Field data-invalid={!!errors.confirmPassword}>
          <Label htmlFor={`${id}-confirmPassword`}>Confirm password</Label>
          <PasswordInput
            {...register("confirmPassword")}
            id={`${id}-confirmPassword`}
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            className="text-white"
          />
          <FieldError errors={[errors.confirmPassword]} />
        </Field>

        {serverError && <FieldError>{serverError}</FieldError>}

        <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Register"}
        </Button>
      </FieldGroup>

      <p className="mt-6 text-center text-sm text-white/60">
        Already have an account?{" "}
        <Link href="/login" className="text-white underline underline-offset-4">
          Login
        </Link>
      </p>
    </form>
  );
}
