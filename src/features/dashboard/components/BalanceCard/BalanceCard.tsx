import Card from "@/components/ui/Card";
import formatCurrency from "@/shared/utils";

interface BalanceProps {
    balance: number;
    income: number;
    expense: number;
}

export default function BalanceCard({ balance, income, expense }: BalanceProps) {
    return (
        <Card>
            <p className="text-sm text-gray-500">
                Total Balance
            </p>
            <h1 className="mt-2 text-4xl font-bold">
                {formatCurrency(balance)}
            </h1>
            <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                    <p className="text-sm text-gray-500">
                        Income
                    </p>
                    <p className="font-semibold text-green-600">
                        {formatCurrency(income)}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Expense
                    </p>
                    <p className="font-semibold text-red-600">
                        {formatCurrency(expense)}
                    </p>
                </div>
            </div>
        </Card>
    );
}