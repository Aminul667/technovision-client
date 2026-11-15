import { productService } from "@/services/product.service";
import ProductCard from "@/components/Shared/UI/ProductCard";
import PaginationControl from "@/components/Shared/UI/PaginationControl";
import ProductSortSelect from "@/components/Pages/Products/ProductSortSelect";
import { TProductProps } from "@/types/product.type";
import { Metadata } from "next";

const DEFAULT_LIMIT = 20;

interface SingleBrandPageProps {
  params: Promise<{ brandName: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  params,
}: SingleBrandPageProps): Promise<Metadata> {
  const { brandName } = await params;
  const name = decodeURIComponent(brandName);

  return {
    title: `${name} Products | Techno Vision`,
    description: `Browse all ${name} products. Find the best deals and latest arrivals.`,
  };
}

const SingleBrandPage = async ({
  params,
  searchParams,
}: SingleBrandPageProps) => {
  const { brandName } = await params;
  const resolvedSearchParams = await searchParams;
  const name = decodeURIComponent(brandName);

  const limitParam = Array.isArray(resolvedSearchParams.limit)
    ? resolvedSearchParams.limit[0]
    : resolvedSearchParams.limit;
  const pageParam = Array.isArray(resolvedSearchParams.page)
    ? resolvedSearchParams.page[0]
    : resolvedSearchParams.page;
  const limit = Number(limitParam) || DEFAULT_LIMIT;
  const page = Number(pageParam) || 1;

  const { data, error } = await productService.getProducts({
    ...resolvedSearchParams,
    "brand.name": name,
    page: String(page),
    limit: String(limit),
  });

  if (error) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        {error.message}
      </div>
    );
  }

  const products: TProductProps[] = data?.data ?? [];
  const meta = data?.meta;

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <p className="text-lg font-medium">
          No products from &ldquo;{name}&rdquo;
        </p>
        <p className="text-sm mt-1">Try browsing other brands</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <h2 className="text-2xl font-bold tracking-tight mb-5">{name}</h2>

      {/* Results count & sort */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">{products.length}</span>{" "}
          of <span className="font-medium text-foreground">{meta?.total}</span>{" "}
          products
        </p>
        <ProductSortSelect />
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 justify-items-center">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      {/* Pagination */}
      <PaginationControl
        currentPage={page}
        totalPages={meta?.totalPages ?? 1}
        total={meta?.total ?? 0}
        limit={limit}
      />
    </div>
  );
};

export default SingleBrandPage;