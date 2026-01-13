import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DeleteDebtUseCase } from "../../application/delete-debt.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";

const repository = new DebtApiRepository();
const deleteDebtUseCase = new DeleteDebtUseCase(repository);

export const useDeleteDebt = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteDebtUseCase.execute(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["debts"] });
      queryClient.invalidateQueries({ queryKey: ["aggregations"] });
    },
  });
};
