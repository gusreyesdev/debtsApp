import type { DebtEntity } from "../../domain/entities/debt.entity";

export const getDebtStatusBadgeClasses = (debt: DebtEntity): string => {
  if (debt.isPaid) return "bg-green-100 text-green-800";
  if (debt.isActivated) return "bg-yellow-100 text-yellow-800";
  return "bg-gray-100 text-gray-800";
};

export const getDebtStatusLabel = (debt: DebtEntity): string => {
  if (debt.isPaid) return "Pagada";
  if (debt.isActivated) return "Activada";
  return "Pendiente";
};
