import type {
  DebtAggregations,
  DebtRepository,
} from "../domain/debt.repository";

export class GetAggregationsUseCase {
  private readonly repository: DebtRepository;

  constructor(repository: DebtRepository) {
    this.repository = repository;
  }

  async execute(): Promise<DebtAggregations> {
    return this.repository.getAggregations();
  }
}
