import Card from "@/components/ui/Card";

interface TransactionListProps {
    transactions: any[]; // Replace 'any[]' with the actual type for transactions
}

export default function TransactionList({ transactions }: TransactionListProps) {
    console.log('TRANSACTIONS' ,transactions);
    return (
        <div>
            <h2 className="mb-3 font-semibold">
                Recent Transactions
            </h2>
            {transactions.length > 0 ? (
                <ul className="space-y-2">
                    {transactions.map((transaction) => (
                        <li key={transaction.id}>
                            <Card className="flex items-center justify-between py-4">
                                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                                    {transaction.category.icon}
                                </div>
                                <div className="py-4">
                                    <p className="font-medium">
                                        {transaction.description}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {transaction.category.name} | {transaction.transactionDate}
                                    </p>
                                </div>
                            </Card>
                        </li>
                    ))}
                </ul>
            ) : (
                <Card>
                    <div className="py-8 text-center">
                        <div className="text-5xl">
                            💸
                        </div>
                        <p className="mt-4 text-gray-500">
                            Belum ada transaksi
                        </p>
                        <p className="text-sm text-gray-400">
                            Tekan tombol + untuk menambah transaksi pertama.
                        </p>
                    </div>
                </Card>
            )}
        </div >
    );
}