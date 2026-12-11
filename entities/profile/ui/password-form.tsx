"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/entities/auth/ui/password-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { changePasswordSchema, type ChangePasswordSchema } from "../schema/profile.schema";
import { sendJson } from "./send-json";

const fields = [
  { name: "currentPassword", label: "Текущий пароль", autoComplete: "current-password" },
  { name: "newPassword", label: "Новый пароль", autoComplete: "new-password" },
  { name: "confirmPassword", label: "Повторите новый пароль", autoComplete: "new-password" },
] as const;

export function PasswordForm() {
  const id = useId();
  const [status, setStatus] = useState<{ error?: string; success?: string }>({});
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const onSubmit = async (data: ChangePasswordSchema) => {
    setStatus({});
    const error = await sendJson("/api/profile/password", "POST", data);
    if (error) return setStatus({ error });
    reset();
    setStatus({ success: "Пароль изменён" });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        {fields.map((field) => (
          <Field key={field.name} data-invalid={!!errors[field.name]}>
            <Label htmlFor={`${id}-${field.name}`}>{field.label}</Label>
            <PasswordInput
              {...register(field.name)}
              id={`${id}-${field.name}`}
              autoComplete={field.autoComplete}
              aria-invalid={!!errors[field.name]}
              className="text-white"
            />
            <FieldError errors={[errors[field.name]]} />
          </Field>
        ))}
        {status.error && <FieldError>{status.error}</FieldError>}
        {status.success && <p role="status" className="text-sm text-green-400">{status.success}</p>}
        <Button type="submit" variant="primary" className="self-start" disabled={isSubmitting}>
          {isSubmitting ? "Сохраняю..." : "Сменить пароль"}
        </Button>
      </FieldGroup>
    </form>
  );
}
