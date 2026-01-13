import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MarkDebtAsPaidUseCase } from "../../application/mark-debt-as-paid.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";

const repository = new DebtApiRepository();
const markAsPaidUseCase = new MarkDebtAsPaidUseCase(repository);

export const useMarkAsPaid = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => markAsPaidUseCase.execute(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["debt", data.id] });
      queryClient.invalidateQueries({ queryKey: ["debts"] });
      queryClient.invalidateQueries({ queryKey: ["aggregations"] });
    },
  });
};
