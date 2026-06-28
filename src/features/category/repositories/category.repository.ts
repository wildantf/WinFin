import { db } from "@/database/db";
import type { FinanceType } from "@/shared/constants/finance";

import type {
    Category,
    CreateCategoryInput,
    UpdateCategoryInput,
    // CategoryFilter,
} from "../entities";

export class CategoryRepository {

    async create(
        data: CreateCategoryInput
    ): Promise<number> {
        const now = new Date().toISOString();
        return db.categories.add({
            ...data,
            createdAt: now,
            updatedAt: now,
        });
    }

    async update(
        id: number,
        data: UpdateCategoryInput
    ): Promise<number> {
        return db.categories.update(id, {
            ...data,
            updatedAt: new Date().toISOString(),
        });
    }

    async delete(
        id: number
    ): Promise<void> {
        await db.categories.delete(id);
    }

    async findByType(type: FinanceType) {
        return db.categories
            .where("type")
            .equals(type)
            .sortBy("name");
    }

    async findById(
        id: number
    ): Promise<Category | undefined> {
        return db.categories.get(id);
    }

    async findAll(): Promise<Category[]> {
        return db.categories
            .orderBy("name")
            .reverse()
            .toArray();
    }


}
export const categoryRepository =
    new CategoryRepository();