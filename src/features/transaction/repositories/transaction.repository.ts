import { db } from "@/database/db";
import type { FinanceType } from "@/shared/constants/finance";

import type {
    Transaction,
    CreateTransactionInput,
    UpdateTransactionInput,
    // TransactionFilter,
} from "../entities";

export class TransactionRepository {
    async create(
        data: CreateTransactionInput
    ): Promise<number> {
        const now = new Date().toISOString();
        return db.transactions.add({
            ...data,
            createdAt: now,
            updatedAt: now,
            syncedAt: null,
        });
    }

    async update(
        id: number,
        data: UpdateTransactionInput
    ): Promise<number> {
        return db.transactions.update(id, {
            ...data,
            updatedAt: new Date().toISOString(),
        });
    }

    async delete(
        id: number
    ): Promise<void> {
        await db.transactions.delete(id);
    }

    async findByType(type: FinanceType) {
        return db.categories
            .where("type")
            .equals(type)
            .sortBy("name");
    }


    async findById(
        id: number
    ): Promise<Transaction | undefined> {
        return db.transactions.get(id);
    }

    async findAll(): Promise<Transaction[]> {
        return db.transactions
            .orderBy("transactionDate")
            .reverse()
            .toArray();
    }

    async findUnsynced(): Promise<Transaction[]> {
        return db.transactions
            .filter(t => !t.syncedAt)
            .toArray();
    }

}
export const transactionRepository =
    new TransactionRepository();