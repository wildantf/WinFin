import type { FinanceType } from "../constants/finance";

export interface Transaction {
    id?: number;
    type: FinanceType;
    amount: number;
    categoryId: number;
    description?: string;
    transactionDate: string;
    createdAt: string;
    updatedAt: string;
}