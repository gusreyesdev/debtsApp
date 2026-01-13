import type { CreateDebtDto, DebtRepository } from "../domain/debt.repository";
import type { DebtEntity } from "../domain/entities/debt.entity";

export class CreateDebtUseCase {
  private readonly repository: DebtRepository;

  constructor(repository: DebtRepository) {
    this.repository = repository;
  }

  async execute(dto: CreateDebtDto): Promise<DebtEntity> {
    return this.repository.create(dto);
  }
}
