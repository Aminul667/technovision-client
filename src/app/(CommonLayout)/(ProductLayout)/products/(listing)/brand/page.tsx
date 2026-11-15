import { brandService } from "@/services/brand.service";
import BrandCard from "@/components/Shared/UI/BrandCard";
import { TBrandProps } from "@/types";
import Link from "next/link";

const BrandPage = async () => {
  const { data, error } = await brandService.getBrands();
  const brands: TBrandProps[] = data?.data ?? [];

  if (error) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        {error.message}
      </div>
    );
  }

  if (brands.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <p className="text-lg font-medium">No brands found</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight mb-6">All Brands</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            href={`/products/brand/${encodeURIComponent(brand.name)}`}
          >
            <BrandCard {...brand} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BrandPage;
