import { productService } from "@/services/product.service";
import { TProductProps } from "@/types/product.type";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProductCarousel from "./ProductCarousel";

const BestSelling = async () => {
  const { data, error } = await productService.getProducts({ limit: "12" });
  const products: TProductProps[] = data?.data ?? [];

  if (error || products.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-[1170px]">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Best Selling Products
          </h2>
          <Link
            href="/products"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            View All Products
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ProductCarousel products={products} />
      </div>
    </section>
  );
};

export default BestSelling;