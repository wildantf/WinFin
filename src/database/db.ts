import Dexie, { type Table } from "dexie";
import type { Transaction } from "@/features/transaction/entities";
import type { Category } from "@/features/category/entities";

class FinanceDatabase extends Dexie {
    transactions!: Table<Transaction>;
    categories!: Table<Category>;

    constructor() {
        super("FinanceTrackerDB");

        this.version(1).stores({
            transactions: "++id,type,categoryId,transactionDate,synced",
            categories: "++id,type,name",
        });

        this.transactions = this.table("transactions");
        this.categories = this.table("categories");
    }
}

export const db = new FinanceDatabase();