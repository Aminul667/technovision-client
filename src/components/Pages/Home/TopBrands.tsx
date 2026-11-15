import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { brandService } from "@/services/brand.service";
import { TBrandProps } from "@/types/product.type";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const TopBrands = async () => {
  const { data, error } = await brandService.getBrands();
  const brands: TBrandProps[] = data?.data ?? [];

  if (error || brands.length === 0) {
    return null;
  }

  return (
    <section className="py-8 sm:py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-[1170px]">
        <div className="rounded-2xl bg-linear-to-r from-primary/5 to-primary/10 px-6 py-6 ring-1 ring-primary/10 sm:px-8">
          {/* Header */}
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Top Brands
            </h2>
            <Link
              href="/products/brand"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              View All Brands
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Logos */}
          <Carousel opts={{ align: "start", dragFree: true }} className="mt-5">
            <CarouselContent className="-ml-4">
              {brands.map((brand) => (
                <CarouselItem
                  key={brand.id}
                  className="basis-1/3 sm:basis-1/4 md:basis-[14.2857%]"
                >
                  <Link
                    href={`/products/brand/${encodeURIComponent(brand.name)}`}
                    className="group flex flex-col items-center justify-center gap-2"
                    title={brand.name}
                  >
                    <div className="flex aspect-square w-full max-w-[88px] items-center justify-center rounded-full bg-card p-4 ring-1 ring-primary/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-primary/10">
                      {brand.image ? (
                        <Image
                          src={brand.image}
                          alt={brand.name}
                          width={120}
                          height={40}
                          className="h-full w-full object-contain opacity-70 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                        />
                      ) : (
                        <span className="text-lg font-bold text-muted-foreground transition-colors group-hover:text-foreground">
                          {brand.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <span className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
                      {brand.name}
                    </span>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-3 hidden sm:flex" />
            <CarouselNext className="-right-3 hidden sm:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TopBrands;