import { useQuery } from "@tanstack/react-query";
import { GetUserDebtsUseCase } from "../../application/get-user-debts.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";

const repository = new DebtApiRepository();
const getUserDebtsUseCase = new GetUserDebtsUseCase(repository);

export const useUserDebts = (
  userId: string,
  status?: "pending" | "paid" | "all"
) => {
  return useQuery({
    queryKey: ["debts", "user", userId, status],
    queryFn: () => getUserDebtsUseCase.execute(userId, status),
    enabled: !!userId
  });
};
