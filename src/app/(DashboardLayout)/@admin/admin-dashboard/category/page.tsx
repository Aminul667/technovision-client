export const dynamic = "force-dynamic";

import CategoryFormDialog from "@/components/Pages/Dashboard/Admin/Category/CategoryFormDialog";
import CategoryTable from "@/components/Pages/Dashboard/Admin/Category/CategoryTable";
import OpenModalButton from "@/components/Shared/UI/OpenModalButton";
import { categoryService } from "@/services/category.service";

const CategoryPage = async () => {
  const { data, error } = await categoryService.getCategories();

  // Check the error before touching `data` — it's null when the request fails.
  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const categories = data.data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Categories
          </h1>
          <p className="text-sm text-muted-foreground">
            Drag rows to change the order they appear in the shop
          </p>
        </div>
        <OpenModalButton params={{ create: "1" }}>Add Category</OpenModalButton>
      </div>

      <CategoryTable categories={categories} />

      {/* Opened by ?create=1 or ?edit=<id> */}
      <CategoryFormDialog categories={categories} />
    </div>
  );
};

export default CategoryPage;
