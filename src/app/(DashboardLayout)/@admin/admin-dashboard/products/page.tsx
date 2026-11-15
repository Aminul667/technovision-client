export const dynamic = "force-dynamic";

import ProductStats from "@/components/Pages/Dashboard/Admin/Product/ProductStats";
import ProductTable from "@/components/Pages/Dashboard/Admin/Product/ProductTable";
import { Button } from "@/components/ui/button";
import { categoryService } from "@/services/category.service";
import { colorService } from "@/services/color.service";
import { metaService } from "@/services/meta.service";
import { productService } from "@/services/product.service";
import { Plus } from "lucide-react";
import Link from "next/link";

const DEFAULT_LIMIT = 10;

const AllProductPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  const params = await searchParams;
  const limitParam = Array.isArray(params.limit) ? params.limit[0] : params.limit;
  const pageParam = Array.isArray(params.page) ? params.page[0] : params.page;
  const limit = Number(limitParam) || DEFAULT_LIMIT;
  const page = Number(pageParam) || 1;

  const [{ data, error }, colorsRes, categoriesRes, filterOptionsRes, statsRes] =
    await Promise.all([
      productService.getProductsForAdmin({
        ...params,
        page: String(page),
        limit: String(limit),
      }),
      colorService.getColors({ limit: "all" }),
      categoryService.getCategories(),
      metaService.getFilterOptions(),
      productService.getProductStatsForAdmin(),
    ]);

  const products = data?.data ?? [];
  const meta = data?.meta;
  const colors = colorsRes?.data?.data ?? [];
  const categories = categoriesRes?.data?.data ?? [];
  // Values that actually exist on variants, so the filters can only pick
  // something the backend's exact-match filter will find.
  const filterOptions = filterOptionsRes?.data?.data;
  const attributeOptions = {
    rams: filterOptions?.rams ?? [],
    storages: filterOptions?.storages ?? [],
    screenSizes: filterOptions?.screenSizes ?? [],
  };

  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            All Products
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your catalogue, variants and stock
          </p>
        </div>
        <Button
          asChild
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Link href="/admin-dashboard/products/new">
            <Plus className="mr-1 size-4" />
            Add Product
          </Link>
        </Button>
      </div>

      {statsRes.data && <ProductStats stats={statsRes.data} />}

      <ProductTable
        products={products}
        colors={colors}
        categories={categories}
        attributeOptions={attributeOptions}
        currentPage={page}
        totalPages={meta?.totalPages ?? 1}
        total={meta?.total ?? 0}
        limit={limit}
      />
    </div>
  );
};

export default AllProductPage;
