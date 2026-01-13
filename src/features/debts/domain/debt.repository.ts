import { DebtEntity } from "./entities/debt.entity";

export interface CreateDebtDto {
  amount: number;
  description: string;
  creditorId: string;
}

export interface UpdateDebtDto {
  id: string;
  amount?: number;
  description?: string;
  creditorId?: string;
}

export interface GetDebtsFilters {
  status?: "pending" | "paid" | "all";
}

export interface DebtAggregations {
  totalDebts: number;
  totalPaid: number;
  totalPending: number;
  amountPaid: number;
  amountPending: number;
}

export interface DebtRepository {
  create(dto: CreateDebtDto): Promise<DebtEntity>;
  getById(id: string): Promise<DebtEntity>;
  getAll(filters?: GetDebtsFilters): Promise<DebtEntity[]>;
  update(dto: UpdateDebtDto): Promise<DebtEntity>;
  delete(id: string): Promise<void>;

  activate(id: string): Promise<DebtEntity>;
  markAsPaid(id: string): Promise<DebtEntity>;

  getUserDebts(
    userId: string,
    status?: "pending" | "paid" | "all"
  ): Promise<DebtEntity[]>;
  getAggregations(): Promise<DebtAggregations>;
}
