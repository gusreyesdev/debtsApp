import { UserEntity } from "@/features/auth/domain/entities/user.entity";

interface DebtFromObjectProps {
  id: string;
  amount: number | string;
  description: string;
  isActivated: boolean;
  activatedAt: string | Date | null;
  isPaid: boolean;
  paidAt: string | Date | null;
  debtorId: string;
  creditorId: string;
  createdAt: string | Date;
  updatedAt: string | Date;
  isDeleted: boolean;
  deletedAt: string | Date | null;
  deletedBy: string | null;
  debtor?: {
    id: string;
    email: string;
    name: string;
    createdAt: string | Date;
    updatedAt: string | Date;
  };
  creditor?: {
    id: string;
    email: string;
    name: string;
    createdAt: string | Date;
    updatedAt: string | Date;
  };
  myRole?: "debtor" | "creditor";
}

export class DebtEntity {
  public id: string;
  public amount: number;
  public description: string;
  public isActivated: boolean;
  public activatedAt: Date | null;
  public isPaid: boolean;
  public paidAt: Date | null;
  public debtorId: string;
  public creditorId: string;
  public createdAt: Date;
  public updatedAt: Date;
  public isDeleted: boolean;
  public deletedAt: Date | null;
  public deletedBy: string | null;
  public debtor?: UserEntity;
  public creditor?: UserEntity;
  public myRole?: "debtor" | "creditor";

  constructor(
    id: string,
    amount: number,
    description: string,
    isActivated: boolean,
    activatedAt: Date | null,
    isPaid: boolean,
    paidAt: Date | null,
    debtorId: string,
    creditorId: string,
    createdAt: Date,
    updatedAt: Date,
    isDeleted: boolean,
    deletedAt: Date | null,
    deletedBy: string | null,
    debtor?: UserEntity,
    creditor?: UserEntity,
    myRole?: "debtor" | "creditor"
  ) {
    this.id = id;
    this.amount = amount;
    this.description = description;
    this.isActivated = isActivated;
    this.activatedAt = activatedAt;
    this.isPaid = isPaid;
    this.paidAt = paidAt;
    this.debtorId = debtorId;
    this.creditorId = creditorId;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
    this.isDeleted = isDeleted;
    this.deletedAt = deletedAt;
    this.deletedBy = deletedBy;
    this.debtor = debtor;
    this.creditor = creditor;
    this.myRole = myRole;
  }

  static fromObject(object: DebtFromObjectProps): DebtEntity {
    const {
      id,
      amount,
      description,
      isActivated,
      activatedAt,
      isPaid,
      paidAt,
      debtorId,
      creditorId,
      createdAt,
      updatedAt,
      isDeleted,
      deletedAt,
      deletedBy,
      debtor,
      creditor,
      myRole,
    } = object;

    if (!id) throw new Error("Debt id is required");
    if (amount === undefined || amount === null)
      throw new Error("Debt amount is required");
    if (!description) throw new Error("Debt description is required");
    if (isActivated === undefined)
      throw new Error("Debt isActivated is required");
    if (isPaid === undefined) throw new Error("Debt isPaid is required");
    if (!debtorId) throw new Error("Debt debtorId is required");
    if (!creditorId) throw new Error("Debt creditorId is required");
    if (!createdAt) throw new Error("Debt createdAt is required");
    if (!updatedAt) throw new Error("Debt updatedAt is required");
    if (isDeleted === undefined) throw new Error("Debt isDeleted is required");

    return new DebtEntity(
      id,
      Number(amount),
      description,
      isActivated,
      activatedAt ? new Date(activatedAt) : null,
      isPaid,
      paidAt ? new Date(paidAt) : null,
      debtorId,
      creditorId,
      new Date(createdAt),
      new Date(updatedAt),
      isDeleted,
      deletedAt ? new Date(deletedAt) : null,
      deletedBy ?? null,
      debtor ? UserEntity.fromObject(debtor) : undefined,
      creditor ? UserEntity.fromObject(creditor) : undefined,
      myRole
    );
  }

  get canBeModified(): boolean {
    return !this.isActivated && !this.isPaid;
  }

  get canBeActivated(): boolean {
    return !this.isActivated && !this.isPaid && this.myRole === "creditor";
  }

  get canBePaid(): boolean {
    return this.isActivated && !this.isPaid && this.myRole === "creditor";
  }

  get canBeDeleted(): boolean {
    return !this.isActivated && !this.isPaid;
  }
}
