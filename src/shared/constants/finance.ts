export const FINANCE_TYPE = {
    INCOME: "income",
    EXPENSE: "expense",
} as const;

export type FinanceType =
    (typeof FINANCE_TYPE)[keyof typeof FINANCE_TYPE];