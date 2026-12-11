import { z } from "zod";
import { passwordRule } from "@/entities/auth/schema/auth.schema";

export const nameSchema = z.object({
    name: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(50, { message: "Name must be at most 50 characters" }),
});

export type NameSchema = z.infer<typeof nameSchema>;

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, { message: "Enter your current password" }),
    newPassword: passwordRule,
    confirmPassword: z.string().min(1, { message: "Confirm your password" }),
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
}).refine((data) => data.newPassword !== data.currentPassword, {
    message: "New password must differ from the current one",
    path: ["newPassword"],
});

export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;

export const deleteAccountSchema = z.object({
    password: z.string().min(1, { message: "Enter your password" }),
});

export type DeleteAccountSchema = z.infer<typeof deleteAccountSchema>;
