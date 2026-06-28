import type { FinanceType } from "@/shared/constants/finance";

export interface CreateTransactionInput {
    categoryId: number;
    amount: number;
    description?: string;
    type: FinanceType;
    note?: string;
    transactionDate: string;
}

export interface UpdateTransactionInput
    extends CreateTransactionInput { }

export interface TransactionFilter {
    type?: FinanceType;
    categoryId?: number;
    keyword?: string;
    startDate?: Date;
    endDate?: Date;
}

export interface TransactionSummary {
    income: number;
    expense: number;
    balance: number;
}