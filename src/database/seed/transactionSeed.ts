import { FINANCE_TYPE } from "@/shared/constants/finance";
import { transactionRepository } from "@/features/transaction/repositories";
import type { Transaction } from "@/features/transaction/entities";
export async function seedTransaction() {
    const count = await transactionRepository.findAll();

    if (count.length > 0) return;


    const transactions: Omit<Transaction, "id" | "createdAt" | "updatedAt">[]  = [
        {
            type: FINANCE_TYPE.INCOME,
            amount: 5000000,
            categoryId: 4,
            description: "Testing",
            transactionDate: "2026-06-28",
        },
        {
            type: FINANCE_TYPE.EXPENSE,
            amount: 20000,
            categoryId: 1,
            description: "Testing",
            transactionDate: "2026-06-28",
        }
    ];

    for (const transaction of transactions) {
        await transactionRepository.create({
            ...transaction,
        });
    }
};
