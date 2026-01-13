import type { DebtRepository, UpdateDebtDto } from "../domain/debt.repository";
import type { DebtEntity } from "../domain/entities/debt.entity";

export class UpdateDebtUseCase {
  private readonly repository: DebtRepository;

  constructor(repository: DebtRepository) {
    this.repository = repository;
  }

  async execute(dto: UpdateDebtDto): Promise<DebtEntity> {
    return this.repository.update(dto);
  }
}
