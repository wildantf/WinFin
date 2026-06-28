import {
    seedCategory,
    seedTransaction
} from "@/database/seed";

export async function bootstrapApp() {
    await seedCategory();
    await seedTransaction();
}