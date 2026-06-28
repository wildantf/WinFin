import BalanceCard from "../components/BalanceCard";
import CategoryList from "../components/CategoryList";
import TransactionList from "../components/TransactionList";
import { useDashboard } from "../hooks/useDashboard";

export default function Dashboard() {
    const {
        balance,
        totalIncome,
        totalExpense,
        categories,
        recentTransactions,
    } = useDashboard();
    return (
        <div className="space-y-6 p-4">
            <BalanceCard
                balance={balance}
                income={totalIncome}
                expense={totalExpense}
            />

            <CategoryList
                categories={categories}
            />

            <TransactionList
                transactions={recentTransactions}
            />
        </div>
    );
}