import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateDebtUseCase } from "../../application/update-debt.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";
import type { UpdateDebtDto } from "../../domain/debt.repository";

const repository = new DebtApiRepository();
const updateDebtUseCase = new UpdateDebtUseCase(repository);

export const useUpdateDebt = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: UpdateDebtDto) => updateDebtUseCase.execute(dto),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["debt", data.id] });
      queryClient.invalidateQueries({ queryKey: ["debts"] });
    },
  });
};
