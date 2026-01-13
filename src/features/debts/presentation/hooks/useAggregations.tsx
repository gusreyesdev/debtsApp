import { useQuery } from "@tanstack/react-query";
import { GetAggregationsUseCase } from "../../application/get-aggregations.usecase";
import { DebtApiRepository } from "../../infrastructure/debt-api.repository";

const repository = new DebtApiRepository();
const getAggregationsUseCase = new GetAggregationsUseCase(repository);

export const useAggregations = () => {
  return useQuery({
    queryKey: ["aggregations"],
    queryFn: () => getAggregationsUseCase.execute()
  });
};
