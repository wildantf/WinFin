import type { FinanceType } from "@/shared/constants/finance";

export interface CreateCategoryInput {
    name: string;
    icon?: string;
    type: FinanceType;
    color?: string;
    createdAt: string;
    updatedAt: string;
}

export type UpdateCategoryInput = Partial<CreateCategoryInput>;

export interface CategoryFilter {
    type?: FinanceType;
    name?: string;
    startDate?: Date;
    endDate?: Date;
    keyword?: string;
}

export interface TransactionSummary {
    income: number;
    expense: number;
    balance: number;
}