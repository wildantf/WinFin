import { useState } from "react";

import { FINANCE_TYPE } from "@/shared/constants";

// import { useFinance } from "@/hooks/useFinance";

import type { TransactionFormProps } from "./TransactionForm.types";

export default function TransactionForm({
    initialData,
    onSuccess,
    onCancel,
}: TransactionFormProps) {

    // const { categories } = useFinance();

    const [type, setType] = useState(
        initialData?.type ?? FINANCE_TYPE.EXPENSE
    );

    const [amount, setAmount] = useState(
        initialData?.amount?.toString() ?? ""
    );

    const [categoryId, setCategoryId] = useState(
        initialData?.categoryId?.toString() ?? ""
    );

    const [description, setDescription] = useState(
        initialData?.description ?? ""
    );

    const [transactionDate, setTransactionDate] = useState(
        initialData?.transactionDate ??
        new Date().toISOString().slice(0, 10)
    );

    return (
        <form>
            <h2>Add Transaction</h2>
        </form>
    );
}