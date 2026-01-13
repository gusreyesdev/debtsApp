import { useQuery } from "@tanstack/react-query";
import { GetDebtsUseCase } from "../../application/get-debts.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";
import type { GetDebtsFilters } from "../../domain/debt.repository";

const repository = new DebtApiRepository();
const getDebtsUseCase = new GetDebtsUseCase(repository);

export const useDebts = (filters?: GetDebtsFilters) => {
  return useQuery({
    queryKey: ["debts", filters],
    queryFn: () => getDebtsUseCase.execute(filters)
  });
};
