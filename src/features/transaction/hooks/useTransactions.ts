import { useEffect, useState } from "react";

import { transactionRepository } from "../repositories";

import type {
    Transaction,
    CreateTransactionInput,
} from "../entities";

export default function useTransactions() {

    const [transactions, setTransactions] =
        useState<Transaction[]>([]);

    const [loading, setLoading] =
        useState(false);


    async function load() {
        setLoading(true);
        setTransactions(
            await transactionRepository.findAll()
        );

        setLoading(false);
    }

    async function create(
        data: CreateTransactionInput
    ) {
        await transactionRepository.create(data);
        await load();
    }

    async function remove(
        id: number
    ) {
        await transactionRepository.delete(id);
        await load();
    }

    useEffect(() => {
        load();
    }, []);

    return {
        loading,
        transactions,
        create,
        remove,
        refresh: load,
    };
}