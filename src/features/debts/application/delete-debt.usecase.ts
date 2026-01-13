import type { DebtRepository } from "../domain/debt.repository";

export class DeleteDebtUseCase {
  private readonly repository: DebtRepository;

  constructor(repository: DebtRepository) {
    this.repository = repository;
  }

  async execute(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
