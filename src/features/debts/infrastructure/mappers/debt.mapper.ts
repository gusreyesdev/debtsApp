import { DebtEntity } from "../../domain/entities/debt.entity";
import type { DebtResponseRaw } from "../interfaces/debt-response.interface";

export class DebtMapper {
  static fromApiToEntity(apiDebt: DebtResponseRaw): DebtEntity {
    return DebtEntity.fromObject({
      id: apiDebt.id,
      amount: apiDebt.amount,
      description: apiDebt.description,
      isActivated: apiDebt.isActivated,
      activatedAt: apiDebt.activatedAt,
      isPaid: apiDebt.isPaid,
      paidAt: apiDebt.paidAt,
      debtorId: apiDebt.debtorId,
      creditorId: apiDebt.creditorId,
      createdAt: apiDebt.createdAt,
      updatedAt: apiDebt.updatedAt,
      isDeleted: apiDebt.isDeleted,
      deletedAt: apiDebt.deletedAt,
      deletedBy: apiDebt.deletedBy,
      debtor: apiDebt.debtor,
      creditor: apiDebt.creditor,
      myRole: apiDebt.myRole,
    });
  }

  static fromApiToEntityList(apiDebts: DebtResponseRaw[]): DebtEntity[] {
    return apiDebts.map((debt) => this.fromApiToEntity(debt));
  }
}
