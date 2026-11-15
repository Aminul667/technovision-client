"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { TWishlist, TWishlistItem } from "@/types/wishlist.type";
import { Button } from "@/components/ui/button";
import { Star, Trash2, XCircle } from "lucide-react";
import { removeFromWishlist, clearWishlist } from "@/actions/wishlist.action";
import { getOfferLabel } from "@/lib/offer";
import { toast } from "sonner";

const WishlistPage = ({ wishlist }: { wishlist: TWishlist }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRemove = (productId: string) => {
    startTransition(async () => {
      const res = await removeFromWishlist(productId);
      if (res.error) {
        toast.error(res.error.message);
        return;
      }
      router.refresh();
    });
  };

  const handleClear = () => {
    startTransition(async () => {
      const res = await clearWishlist();
      if (res.error) {
        toast.error(res.error.message);
        return;
      }
      router.refresh();
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-foreground">
          My Wishlist ({wishlist.totalItems})
        </h1>
        <Button
          variant="outline"
          size="sm"
          className="text-destructive hover:text-destructive/80 hover:bg-destructive/5 cursor-pointer"
          disabled={isPending}
          onClick={handleClear}
        >
          <XCircle className="size-4 mr-1.5" />
          Clear Wishlist
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-items-center">
        {wishlist.items.map((item) => (
          <WishlistItemCard
            key={item.id}
            item={item}
            isPending={isPending}
            onRemove={handleRemove}
          />
        ))}
      </div>
    </div>
  );
};

const WishlistItemCard = ({
  item,
  isPending,
  onRemove,
}: {
  item: TWishlistItem;
  isPending: boolean;
  onRemove: (productId: string) => void;
}) => {
  const { product } = item;
  const productHref = `/products/${product.slug}/${product.id}`;
  const isUnavailable = product.status !== "ACTIVE" || product.isDeleted;
  const hasDiscount =
    product.startingFromDiscountedPrice !== null &&
    product.startingFromDiscountedPrice < product.startingFromPrice;

  return (
    <div className="group relative block w-full max-w-45 shadow-sm rounded-md bg-card hover:shadow-md transition-shadow duration-300">
      {/* Remove button */}
      <button
        type="button"
        onClick={() => onRemove(product.id)}
        disabled={isPending}
        aria-label="Remove from wishlist"
        className="absolute top-1.5 right-1.5 z-10 grid size-7 place-items-center rounded-full bg-card border border-border shadow-md ring-1 ring-black/5 text-muted-foreground transition-all duration-200 hover:scale-110 hover:border-destructive/20 hover:text-destructive hover:shadow-lg active:scale-95 disabled:opacity-60 disabled:hover:scale-100"
      >
        <Trash2 className="size-3.5" />
      </button>

      <Link href={productHref}>
        {/* Image */}
        <div className="relative aspect-square bg-muted/50 rounded-md overflow-hidden mb-2">
          {product.thumbnail ? (
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className={`object-contain p-2 group-hover:scale-105 transition-transform duration-300 ${
                isUnavailable ? "opacity-50 grayscale" : ""
              }`}
              sizes="180px"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground/40 text-[10px]">
              No image
            </div>
          )}

          {hasDiscount && (
            <span className="absolute top-1.5 left-1.5 bg-destructive text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
              {getOfferLabel({
                price: product.startingFromPrice,
                discountedPrice: product.startingFromDiscountedPrice,
                offerType: product.startingFromOfferType,
                offerValue: product.startingFromOfferValue,
              })}
            </span>
          )}

          {isUnavailable && (
            <span className="absolute bottom-1.5 left-1.5 bg-black/70 text-white text-[10px] font-medium px-1.5 py-0.5 rounded-sm">
              Unavailable
            </span>
          )}
        </div>

        <div className="px-2 pb-2">
          {/* Price */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-semibold text-foreground">
              £
              {(hasDiscount
                ? product.startingFromDiscountedPrice!
                : product.startingFromPrice
              ).toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-[11px] text-muted-foreground line-through">
                £{product.startingFromPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xs text-foreground leading-snug mt-1 line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-0.5 mt-1">
            {Array.from({ length: 5 }, (_, i) => (
              <Star
                key={i}
                className={`size-3 ${
                  i < Math.round(Number(product.averageRating))
                    ? "fill-warning text-warning"
                    : "fill-muted text-muted"
                }`}
              />
            ))}
            <span className="text-[10px] text-muted-foreground ml-0.5">
              {Number(product.averageRating).toFixed(1)}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default WishlistPage;
