import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { categoryService } from "@/services/category.service";
import { TCategoryProps } from "@/types";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Categories = async () => {
  const { data, error } = await categoryService.getCategories();
  const categories: TCategoryProps[] = data?.data ?? [];

  if (error) {
    return <div>{error.message}</div>;
  }

  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="py-14 sm:py-16 px-4 sm:px-6">
      <div className="max-w-[1170px] mx-auto">
        {/* Header */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Shop by Category
          </h2>
          <Link
            href="/products/category"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            View All Categories
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Category carousel */}
        <Carousel
          opts={{ align: "start", dragFree: true }}
          className="px-1"
        >
          <CarouselContent className="-ml-4">
            {categories.map((category) => (
              <CarouselItem
                key={category.id}
                className="basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-[14.2857%]"
              >
                <Link
                  href={`/products/category/${encodeURIComponent(category.name)}`}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  <div className="flex aspect-square w-full max-w-[120px] items-center justify-center rounded-full bg-primary/5 p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-primary/10 group-hover:shadow-lg group-hover:shadow-primary/10">
                    {category.image ? (
                      <Image
                        src={category.image}
                        alt={category.name}
                        width={96}
                        height={96}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <span className="text-2xl font-bold text-primary/30">
                        {category.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                    {category.name}
                  </span>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-3 hidden sm:flex" />
          <CarouselNext className="-right-3 hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default Categories;