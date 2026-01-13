import type {
  DebtRepository,
  GetDebtsFilters,
} from "../domain/debt.repository";
import type { DebtEntity } from "../domain/entities/debt.entity";

export class GetDebtsUseCase {
  private readonly repository: DebtRepository;

  constructor(repository: DebtRepository) {
    this.repository = repository;
  }

  async execute(filters?: GetDebtsFilters): Promise<DebtEntity[]> {
    return this.repository.getAll(filters);
  }
}
