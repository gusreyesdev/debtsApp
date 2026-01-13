import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ActivateDebtUseCase } from "../../application/activate-debt.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";

const repository = new DebtApiRepository();
const activateDebtUseCase = new ActivateDebtUseCase(repository);

export const useActivateDebt = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => activateDebtUseCase.execute(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["debt", data.id] });
      queryClient.invalidateQueries({ queryKey: ["debts"] });
      queryClient.invalidateQueries({ queryKey: ["aggregations"] });
    },
  });
};
