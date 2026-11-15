import { Suspense } from "react";
import { metaService } from "@/services/meta.service";
import { DynamicBreadcrumb } from "@/components/dynamic-breadcrumb";
import ProductFilterSidebar from "@/components/Pages/Products/ProductFilterSidebar";
import { ProductsTransitionProvider } from "@/components/Pages/Products/ProductsTransition";
import ProductsGridShell from "@/components/Pages/Products/ProductsGridShell";

const ProductsLayout = async ({ children }: { children: React.ReactNode }) => {
  const { data } = await metaService.getFilterOptions();

  const filterOptions = data?.data ?? {
    categories: [],
    brands: [],
    rams: [],
    storages: [],
    processors: [],
    screenSizes: [],
    priceRange: { min: 0, max: 0 },
  };

  return (
    <ProductsTransitionProvider>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <DynamicBreadcrumb />

        <div className="flex flex-col lg:flex-row gap-6 mt-6">
          <Suspense fallback={<div className="hidden lg:block w-52 shrink-0" />}>
            <ProductFilterSidebar filterOptions={filterOptions} />
          </Suspense>

          <div className="hidden lg:block w-px bg-border/50 shrink-0" />

          <main className="flex-1 min-w-0">
            <ProductsGridShell>{children}</ProductsGridShell>
          </main>
        </div>
      </div>
    </ProductsTransitionProvider>
  );
};

export default ProductsLayout;
