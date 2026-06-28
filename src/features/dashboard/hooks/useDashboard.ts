import { useMemo } from "react";
import useFinance from "@/hooks/useFinance";

export function useDashboard() {
    const {
        categories,
        transactions,
        loading,
        totalIncome,
        totalExpense,
        balance
    } = useFinance();

   
    const recentTransactions = useMemo(() => {
        return [...transactions]
            .sort((a, b) =>
                b.transactionDate.localeCompare(a.transactionDate)
            )
            .slice(0, 10);
    }, [transactions]);

    return {
        loading,
        categories,
        recentTransactions,
        totalIncome,
        totalExpense,
        balance,
    };
}