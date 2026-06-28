import Card from "@/components/ui/Card";

interface CategoryListProps {
    categories: any[]; // Replace 'any[]' with the actual type for categories
}

export default function CategoryList({ categories }: CategoryListProps) {
    return (
        <div>
            <h2 className="mb-3 font-semibold">
                Categories
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
                {categories.map(category => (
                    <Card
                        key={category.id}
                        className="min-w-24 flex-shrink-0 rounded-xl text-center transition hover:scale-105 flex flex-col justify-center items-center">
                        <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center text-2xl">
                            {category.icon}
                        </div>
                        <p className="mt-2 text-sm font-medium">
                            {category.name}
                        </p>
                    </Card>
                ))}
            </div>
        </div>
    );
}