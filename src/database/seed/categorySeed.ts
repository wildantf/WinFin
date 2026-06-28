import { categoryRepository } from "@/features/category/repositories";
import type { Category } from "@/features/category/entities";

export async function seedCategory() {
    const count = await categoryRepository.findAll();

    if (count.length > 0) return;

    const now = new Date().toISOString();

    const categories: Omit<Category, "id" | "createdAt" | "updatedAt">[] = [
        {
            name: "Food",
            icon: "🍔",
            color: "#EF4444",
            type: "expense",
        },
        {
            name: "Transport",
            icon: "🚗",
            color: "#3B82F6",
            type: "expense",
        },
        {
            name: "Shopping",
            icon: "🛍",
            color: "#8B5CF6",
            type: "expense",
        },
        {
            name: "Salary",
            icon: "💰",
            color: "#22C55E",
            type: "income",
        },
    ];

    for (const category of categories) {
        await categoryRepository.create({
            ...category,
            createdAt: now,
            updatedAt: now,
        });
    }
}