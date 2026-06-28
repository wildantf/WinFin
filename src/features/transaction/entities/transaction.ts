import type { FinanceType } from "@/shared/constants/finance";

export interface Transaction {
    id?: number;
    categoryId: number;
    amount: number;
    type: FinanceType;
    description?: string;
    note?: string;
    transactionDate: string;
    createdAt: string;
    updatedAt: string;
    syncedAt?: string | null;
}