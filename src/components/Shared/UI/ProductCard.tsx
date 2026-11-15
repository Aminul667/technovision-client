import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { TProductProps } from "@/types/product.type";
import { getOfferLabel } from "@/lib/offer";
import WishlistButton from "@/components/Shared/UI/WishlistButton";

const ProductCard = ({
  id,
  slug,
  title,
  thumbnail,
  startingFromPrice,
  startingFromDiscountedPrice,
  startingFromOfferType,
  startingFromOfferValue,
  averageRating,
  isNewArrival,
  isBestSelling,
}: TProductProps) => {
  const hasDiscount =
    startingFromDiscountedPrice !== null &&
    startingFromDiscountedPrice < startingFromPrice;

  const offerLabel = getOfferLabel({
    price: startingFromPrice,
    discountedPrice: startingFromDiscountedPrice,
    offerType: startingFromOfferType,
    offerValue: startingFromOfferValue,
  });

  return (
    <Link
      href={`/products/${slug}/${id}`}
      className="group flex h-full w-full max-w-45 flex-col rounded-md border border-border/70 bg-card shadow-sm hover:shadow-md hover:border-border transition-[box-shadow,border-color] duration-300"
    >
      {/* Image */}
      <div className="relative aspect-square bg-muted/50 rounded-md overflow-hidden mb-2">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
            sizes="180px"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground/40 text-[10px]">
            No image
          </div>
        )}

        {(offerLabel || isNewArrival || isBestSelling) && (
          <div className="absolute top-1.5 left-1.5 right-8 flex flex-wrap items-center gap-1">
            {offerLabel && (
              <span className="bg-destructive text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                {offerLabel}
              </span>
            )}
            {isNewArrival && (
              <span className="bg-success text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                New
              </span>
            )}
            {isBestSelling && (
              <span className="bg-warning text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                Best Seller
              </span>
            )}
          </div>
        )}

        <WishlistButton
          productId={id}
          className="absolute top-1.5 right-1.5 size-7"
        />
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2">
        {/* Price */}
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-semibold text-foreground">
            £
            {(hasDiscount
              ? startingFromDiscountedPrice
              : startingFromPrice
            ).toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="text-[11px] text-muted-foreground line-through">
              £{startingFromPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xs text-foreground leading-snug mt-1 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Rating */}
        <div className="mt-auto flex items-center gap-0.5 pt-1">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              className={`size-3 ${
                i < Math.round(Number(averageRating))
                  ? "fill-warning text-warning"
                  : "fill-muted text-muted"
              }`}
            />
          ))}
          <span className="text-[10px] text-muted-foreground ml-0.5">
            {Number(averageRating).toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
