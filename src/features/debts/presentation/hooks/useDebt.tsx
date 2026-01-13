import { useQuery } from "@tanstack/react-query";
import { GetDebtByIdUseCase } from "../../application/get-debt-by-id.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";

const repository = new DebtApiRepository();
const getDebtByIdUseCase = new GetDebtByIdUseCase(repository);

export const useDebt = (id: string) => {
  return useQuery({
    queryKey: ["debt", id],
    queryFn: () => getDebtByIdUseCase.execute(id),
    enabled: !!id,
  });
};
