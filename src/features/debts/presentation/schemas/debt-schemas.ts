import { z } from "zod";

export const amountValidation = z
  .number()
  .positive("El monto debe ser mayor a 0")
  .min(0.01, "El monto mínimo es $0.01");

export const descriptionValidation = z
  .string()
  .min(1, "La descripción es requerida")
  .min(3, "La descripción debe tener al menos 3 caracteres")
  .max(500, "La descripción no puede exceder 500 caracteres");

export const creditorIdValidation = z
  .string()
  .min(1, "Debe seleccionar un acreedor");

export const createDebtSchema = z.object({
  amount: amountValidation,
  description: descriptionValidation,
  creditorId: creditorIdValidation,
});

export const updateDebtSchema = z.object({
  amount: amountValidation.optional(),
  description: descriptionValidation.optional(),
  creditorId: creditorIdValidation.optional(),
});

export type CreateDebtFormData = z.infer<typeof createDebtSchema>;
export type UpdateDebtFormData = z.infer<typeof updateDebtSchema>;
