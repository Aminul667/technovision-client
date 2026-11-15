import { categoryService } from "@/services/category.service";
import CategoryCard from "@/components/Shared/UI/CategoryCard";
import { TCategoryProps } from "@/types";
import Link from "next/link";

const CategoryPage = async () => {
  const { data, error } = await categoryService.getCategories();
  const categories: TCategoryProps[] = data?.data ?? [];

  if (error) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        {error.message}
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <p className="text-lg font-medium">No categories found</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight mb-6">
        All Categories
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products/category/${encodeURIComponent(category.name)}`}
          >
            <CategoryCard {...category} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;