"use client";

import CategoryCard from "@/components/Shared/UI/CategoryCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { TCategoryProps } from "@/types";
import Link from "next/link";

const CategoryCarousel = ({ categories }: { categories: TCategoryProps[] }) => {
  const needsCarousel = categories.length > 5;

  if (!needsCarousel) {
    return (
      <div className="flex flex-wrap justify-center gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/products/category/${encodeURIComponent(category.name)}`}
          >
            <CategoryCard {...category} />
          </Link>
        ))}
      </div>
    );
  }

  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-4">
        {categories.map((category) => (
          <CarouselItem
            key={category.id}
            className="pl-4 basis-auto"
          >
            <Link href={`/products/category/${encodeURIComponent(category.name)}`}>
              <CategoryCard {...category} />
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-6" />
      <CarouselNext className="-right-6" />
    </Carousel>
  );
};

export default CategoryCarousel;