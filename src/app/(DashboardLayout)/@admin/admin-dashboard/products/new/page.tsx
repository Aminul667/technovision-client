export const dynamic = "force-dynamic";

import AddPrductForm from "@/components/Pages/Dashboard/Admin/Product/AddPrductForm";
import { brandService } from "@/services/brand.service";
import { categoryService } from "@/services/category.service";

const AddProductPage = async () => {
  const categoriesPromise = categoryService.getCategories();
  const brandsPromise = brandService.getBrands();

  const [categories, brands] = await Promise.all([
    categoriesPromise,
    brandsPromise,
  ]);

  return (
    <div>
      <div className="border-b border-border bg-muted/50 rounded-md">
        <div className="mx-auto max-w-2xl px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <h1 className="text-3xl font-bold text-foreground">
              Add A New Product
            </h1>
          </div>
          <p className="text-muted-foreground">
            Add new products to your inventory with ease
          </p>
        </div>
      </div>
      <AddPrductForm
        categories={categories?.data?.data}
        brands={brands?.data?.data}
      />
    </div>
  );
};

export default AddProductPage;
