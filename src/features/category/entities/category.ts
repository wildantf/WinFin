import type { FinanceType } from "@/shared/constants/finance";

export interface Category {
    id?: number;
    name: string;
    icon?: string;
    color?: string;
    type: FinanceType;
    createdAt: string;
    updatedAt: string;
}