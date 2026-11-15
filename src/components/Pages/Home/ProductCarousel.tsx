"use client";

import ProductCard from "@/components/Shared/UI/ProductCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TProductProps } from "@/types/product.type";

const ProductCarousel = ({ products }: { products: TProductProps[] }) => {
  return (
    <Carousel opts={{ align: "start" }} className="w-full">
      <CarouselContent className="-ml-4">
        {products.map((product) => (
          <CarouselItem
            key={product.id}
            className="basis-1/2 pl-4 sm:basis-1/3 lg:basis-1/6"
          >
            <div className="flex h-full justify-center">
              <ProductCard {...product} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-3 hidden sm:flex" />
      <CarouselNext className="-right-3 hidden sm:flex" />
    </Carousel>
  );
};

export default ProductCarousel;