import { z } from "zod";

export const emailValidation = z
  .string()
  .min(1, "El email es requerido")
  .check(z.email("Email inválido"));

export const passwordValidation = z
  .string()
  .min(6, "La contraseña debe tener al menos 6 caracteres");

export const nameValidation = z.string().min(1, "El nombre es requerido");

export const loginSchema = z.object({
  email: emailValidation,
  password: passwordValidation,
});

export const registerSchema = z
  .object({
    name: nameValidation,
    email: emailValidation,
    password: passwordValidation,
    confirmPassword: z.string().min(1, "Confirmar contraseña es requerido"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
