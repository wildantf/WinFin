import { useEffect, useState } from "react";

import { categoryRepository } from "../repositories";

import type {
    Category,
} from "../entities";

export default function useCategories() {
    const [categories, setCategories] =
        useState<Category[]>([]);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        load();
    }, []);

    async function load() {
        setLoading(true);
        const result =
            await categoryRepository.findAll();
        setCategories(result);
        setLoading(false);
    }

    return {
        categories,
        loading,
        refresh: load,
    };

}