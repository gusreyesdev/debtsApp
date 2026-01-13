import type { DebtRepository } from "../domain/debt.repository";
import type { DebtEntity } from "../domain/entities/debt.entity";

export class GetUserDebtsUseCase {
  private readonly repository: DebtRepository;

  constructor(repository: DebtRepository) {
    this.repository = repository;
  }

  async execute(
    userId: string,
    status?: "pending" | "paid" | "all"
  ): Promise<DebtEntity[]> {
    return this.repository.getUserDebts(userId, status);
  }
}
