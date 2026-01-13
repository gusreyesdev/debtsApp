import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateDebtUseCase } from "../../application/create-debt.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";
import type { CreateDebtDto } from "../../domain/debt.repository";

const repository = new DebtApiRepository();
const createDebtUseCase = new CreateDebtUseCase(repository);

export const useCreateDebt = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateDebtDto) => createDebtUseCase.execute(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["debts"] });
      queryClient.invalidateQueries({ queryKey: ["aggregations"] });
    },
  });
};
