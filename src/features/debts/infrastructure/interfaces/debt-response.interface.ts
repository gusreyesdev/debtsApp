export interface DebtResponseRaw {
  id: string;
  amount: number | string;
  description: string;
  isActivated: boolean;
  activatedAt: string | null;
  isPaid: boolean;
  paidAt: string | null;
  debtorId: string;
  creditorId: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  deletedAt: string | null;
  deletedBy: string | null;
  debtor?: {
    id: string;
    email: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
  creditor?: {
    id: string;
    email: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
  myRole?: "debtor" | "creditor";
}
