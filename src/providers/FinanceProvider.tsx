import {
    createContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import type { ReactNode } from "react";

import { transactionRepository } from "@/features/transaction/repositories";
import { categoryRepository } from "@/features/category/repositories";

import type { Transaction } from "@/features/transaction/entities";
import type { Category } from "@/features/category/entities";
import { FINANCE_TYPE } from "@/shared/constants/finance";

interface FinanceContextType {
    transactions: Transaction[];
    categories: Category[];

    loading: boolean;
    totalIncome: number;
    totalExpense: number;
    balance: number;

    refresh: () => Promise<void>;
}

export const FinanceContext =
    createContext<FinanceContextType | null>(null);

interface Props {
    children: ReactNode;
}

export default function FinanceProvider({
    children,
}: Props) {

    const [loading, setLoading] = useState(true);

    const [transactions, setTransactions] =
        useState<Transaction[]>([]);

    const [categories, setCategories] =
        useState<Category[]>([]);

    const totalIncome = useMemo(() => {
        return transactions
            .filter(item => item.type === FINANCE_TYPE.INCOME)
            .reduce((total, item) => total + item.amount, 0);
    }, [transactions]);

    const totalExpense = useMemo(() => {
        return transactions
            .filter(item => item.type === FINANCE_TYPE.EXPENSE)
            .reduce((total, item) => total + item.amount, 0);
    }, [transactions]);

    const balance = totalIncome - totalExpense;

    async function refresh() {
        setLoading(true);

        const [trx, cat] = await Promise.all([
            transactionRepository.findAll(),
            categoryRepository.findAll(),
        ]);

        setTransactions(trx);
        setCategories(cat);

        setLoading(false);
    }

    const categoryMap = useMemo(() => {
        return new Map(
            categories.map(category => [category.id, category])
        );
    }, [categories]);

    const transactionsWithCategory = useMemo(() => {
        return transactions.map(transaction => ({
            ...transaction,
            category: categoryMap.get(transaction.categoryId),
        }));
    }, [transactions, categoryMap]);

    useEffect(() => {
        refresh();
    }, []);

    return (
        <FinanceContext.Provider
            value={{
                loading,
                categories,
                refresh,
                totalIncome,
                totalExpense,
                balance,
                transactions: transactionsWithCategory,
            }
            }>
            {children}
        </FinanceContext.Provider>
    );
}