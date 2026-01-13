import type { DebtRepository } from "../domain/debt.repository";
import type { DebtEntity } from "../domain/entities/debt.entity";

export class MarkDebtAsPaidUseCase {
  private readonly repository: DebtRepository;

  constructor(repository: DebtRepository) {
    this.repository = repository;
  }

  async execute(id: string): Promise<DebtEntity> {
    return this.repository.markAsPaid(id);
  }
}
