"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { nameSchema, type NameSchema } from "../schema/profile.schema";
import { sendJson } from "./send-json";

export function NameForm({ name }: { name: string }) {
  const id = useId();
  const router = useRouter();
  const { update } = useSession();
  const [status, setStatus] = useState<{ error?: string; success?: string }>({});
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isDirty } } = useForm<NameSchema>({
    resolver: zodResolver(nameSchema),
    defaultValues: { name },
  });

  const onSubmit = async (data: NameSchema) => {
    setStatus({});
    const error = await sendJson("/api/profile", "PATCH", data);
    if (error) return setStatus({ error });

    await update();
    reset(data);
    router.refresh();
    setStatus({ success: "Имя сохранено" });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <Label htmlFor={`${id}-name`}>Имя</Label>
          <Input {...register("name")} id={`${id}-name`} autoComplete="name" aria-invalid={!!errors.name} className="text-white" />
          <FieldError errors={[errors.name]} />
        </Field>
        {status.error && <FieldError>{status.error}</FieldError>}
        {status.success && <p role="status" className="text-sm text-green-400">{status.success}</p>}
        <Button type="submit" variant="primary" className="self-start" disabled={isSubmitting || !isDirty}>
          {isSubmitting ? "Сохраняю..." : "Сохранить"}
        </Button>
      </FieldGroup>
    </form>
  );
}
