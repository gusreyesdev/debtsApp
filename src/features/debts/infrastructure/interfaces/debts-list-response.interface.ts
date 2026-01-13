import type { DebtResponseRaw } from "./debt-response.interface";

export type DebtsListResponseRaw = DebtResponseRaw[];

export interface AggregationsResponseRaw {
  totalDebts: number;
  totalAmount: number;
  totalPaid: number;
  totalPending: number;
  amountPaid: number;
  amountPending: number;
}
