import { debtsApi } from "@/config/api/debtsApi";
import type {
  CreateDebtDto,
  DebtAggregations,
  DebtRepository,
  GetDebtsFilters,
  UpdateDebtDto,
} from "../domain/debt.repository";
import { DebtEntity } from "../domain/entities/debt.entity";
import type {
  AggregationsResponseRaw,
  DebtsListResponseRaw,
} from "./interfaces/debts-list-response.interface";
import type { DebtResponseRaw } from "./interfaces/debt-response.interface";
import { DebtMapper } from "./mappers/debt.mapper";

export class DebtApiRepository implements DebtRepository {
  async create(dto: CreateDebtDto): Promise<DebtEntity> {
    try {
      const { data } = await debtsApi.post<DebtResponseRaw>("/debts", dto);
      return DebtMapper.fromApiToEntity(data);
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error creating debt");
    }
  }

  async getById(id: string): Promise<DebtEntity> {
    try {
      const { data } = await debtsApi.get<DebtResponseRaw>(`/debts/${id}`);
      return DebtMapper.fromApiToEntity(data);
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error fetching debt");
    }
  }

  async getAll(filters?: GetDebtsFilters): Promise<DebtEntity[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.status && filters.status !== "all") {
        params.append("status", filters.status);
      }

      const { data } = await debtsApi.get<DebtsListResponseRaw>(
        `/debts?${params.toString()}`
      );
      return DebtMapper.fromApiToEntityList(data);
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error fetching debts");
    }
  }

  async update(dto: UpdateDebtDto): Promise<DebtEntity> {
    try {
      const { id, ...updateData } = dto;
      const { data } = await debtsApi.put<DebtResponseRaw>(
        `/debts/${id}`,
        updateData
      );
      return DebtMapper.fromApiToEntity(data);
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error updating debt");
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await debtsApi.delete(`/debts/${id}`);
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error deleting debt");
    }
  }

  async activate(id: string): Promise<DebtEntity> {
    try {
      const { data } = await debtsApi.patch<DebtResponseRaw>(
        `/debts/${id}/activate`
      );
      return DebtMapper.fromApiToEntity(data);
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error activating debt");
    }
  }

  async markAsPaid(id: string): Promise<DebtEntity> {
    try {
      const { data } = await debtsApi.patch<DebtResponseRaw>(
        `/debts/${id}/pay`
      );
      return DebtMapper.fromApiToEntity(data);
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error marking debt as paid");
    }
  }

  async getUserDebts(
    userId: string,
    status?: "pending" | "paid" | "all"
  ): Promise<DebtEntity[]> {
    try {
      const params = new URLSearchParams();
      if (status && status !== "all") {
        params.append("status", status);
      }

      const { data } = await debtsApi.get<DebtsListResponseRaw>(
        `/debts/user/${userId}?${params.toString()}`
      );
      return DebtMapper.fromApiToEntityList(data);
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error fetching user debts");
    }
  }

  async getAggregations(): Promise<DebtAggregations> {
    try {
      const { data } = await debtsApi.get<AggregationsResponseRaw>(
        "/debts/aggregations"
      );
      return data;
    } catch (error: unknown) {
      if (error instanceof Error && "response" in error) {
        const axiosError = error as {
          response?: { data?: { error?: string } };
        };
        if (axiosError.response?.data?.error) {
          throw new Error(axiosError.response.data.error);
        }
      }
      throw new Error("Error fetching aggregations");
    }
  }
}
