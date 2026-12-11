"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/entities/auth/ui/password-input";
import useCartStore from "@/shared/store/cart.store";
import { zodResolver } from "@hookform/resolvers/zod";
import { signOut } from "next-auth/react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { deleteAccountSchema, type DeleteAccountSchema } from "../schema/profile.schema";
import { sendJson } from "./send-json";

export function DeleteAccount() {
  const id = useId();
  const clearCart = useCartStore((state) => state.clear);
  const [confirming, setConfirming] = useState(false);
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<DeleteAccountSchema>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: { password: "" },
  });

  if (!confirming) {
    return (
      <Button variant="destructive" onClick={() => setConfirming(true)}>
        Удалить аккаунт
      </Button>
    );
  }

  const onSubmit = async (data: DeleteAccountSchema) => {
    setServerError("");
    const error = await sendJson("/api/profile", "DELETE", data);
    if (error) return setServerError(error);
    clearCart();
    await signOut({ callbackUrl: "/" });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <p className="text-sm text-red-300">Аккаунт удалится навсегда, восстановить его будет нельзя.</p>
        <Field data-invalid={!!errors.password}>
          <Label htmlFor={`${id}-password`}>Введите пароль для подтверждения</Label>
          <PasswordInput
            {...register("password")}
            id={`${id}-password`}
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            className="text-white"
          />
          <FieldError errors={[errors.password]} />
        </Field>
        {serverError && <FieldError>{serverError}</FieldError>}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" variant="destructive" disabled={isSubmitting}>
            {isSubmitting ? "Удаляю..." : "Удалить навсегда"}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="text-foreground"
            onClick={() => {
              reset();
              setServerError("");
              setConfirming(false);
            }}
          >
            Отмена
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
