"use client";

import { useState, useMemo, useTransition, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { useWishlist } from "@/components/Providers/WishlistProvider";
import Image from "next/image";
import Link from "next/link";
import { TProductDetailProps } from "@/types/product.type";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Star, CheckCircle2, XCircle, ShoppingCart, Loader2, Info, ChevronLeft, ChevronRight } from "lucide-react";
import { addCartItem } from "@/actions/cart.action";
import { getOfferLabel } from "@/lib/offer";
import { CONDITION_LABELS, CONDITION_DESCRIPTIONS } from "@/constants/productCondition";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type VariantAttributeKey = "ram" | "storage" | "processor" | "cpuCore" | "gpuCore" | "screenSize";

type VariantAttribute = {
  key: VariantAttributeKey;
  label: string;
};

const VARIANT_ATTRIBUTES: VariantAttribute[] = [
  { key: "ram", label: "RAM" },
  { key: "storage", label: "Storage" },
  { key: "processor", label: "Processor" },
  { key: "cpuCore", label: "CPU Cores" },
  { key: "gpuCore", label: "GPU Cores" },
  { key: "screenSize", label: "Screen Size" },
];

const ProductDetail = ({ product }: { product: TProductDetailProps }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { isLoggedIn } = useWishlist();
  const { variants } = product;
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    variants[0]?.id ?? "",
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isAddingToCart, startAddToCart] = useTransition();

  const selectedVariant = variants.find((v) => v.id === selectedVariantId) ?? variants[0];
  const selectedVariantIndex = variants.findIndex(
    (v) => v.id === selectedVariant?.id,
  );

  const selectVariantByOffset = (offset: number) => {
    const target = variants[selectedVariantIndex + offset];
    if (target) {
      setSelectedVariantId(target.id);
      setSelectedImageIndex(0);
    }
  };

  const availableAttributes = useMemo(() => {
    return VARIANT_ATTRIBUTES.map((attr) => {
      const values = [
        ...new Set(
          variants
            .map((v) => v[attr.key] as string | null)
            .filter((val): val is string => !!val && val.trim() !== ""),
        ),
      ];
      return { ...attr, values };
    }).filter((attr) => attr.values.length > 0);
  }, [variants]);

  const availableColors = useMemo(() => {
    const map = new Map<string, { name: string; code: string }>();
    for (const v of variants) {
      if (!v.colorCode || !v.colorCode.trim()) continue;
      if (!map.has(v.colorCode)) {
        map.set(v.colorCode, {
          name: v.colorName?.trim() || v.colorCode,
          code: v.colorCode,
        });
      }
    }
    return [...map.values()];
  }, [variants]);

  const selectByAttribute = (key: VariantAttributeKey, value: string) => {
    const match = variants.find((v) => {
      const val = v[key] as string | null;
      return val === value;
    });
    if (match) {
      setSelectedVariantId(match.id);
      setSelectedImageIndex(0);
    }
  };

  const selectByColorCode = (code: string) => {
    const match = variants.find((v) => v.colorCode === code);
    if (match) {
      setSelectedVariantId(match.id);
      setSelectedImageIndex(0);
    }
  };

  // Gallery shows only the currently selected variant's images. Other
  // variants' images stay hidden until their variant is selected.
  const variantImages = selectedVariant?.images ?? [];

  // Thumbnail slider state
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateThumbScroll = () => {
    const el = thumbsRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    // Reset to the start of the strip whenever the visible image set changes.
    thumbsRef.current?.scrollTo({ left: 0 });
    updateThumbScroll();
    const el = thumbsRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateThumbScroll, { passive: true });
    window.addEventListener("resize", updateThumbScroll);
    return () => {
      el.removeEventListener("scroll", updateThumbScroll);
      window.removeEventListener("resize", updateThumbScroll);
    };
  }, [selectedVariantId, variantImages.length]);

  const scrollThumbs = (direction: "left" | "right") => {
    const el = thumbsRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  const currentImage =
    selectedVariant?.images[selectedImageIndex] ?? product.thumbnail;

  const hasDiscount =
    selectedVariant?.discountedPrice != null &&
    selectedVariant.discountedPrice < selectedVariant.price;

  const offerLabel = selectedVariant
    ? getOfferLabel({
        price: selectedVariant.price,
        discountedPrice: selectedVariant.discountedPrice,
        offerType: selectedVariant.offer?.type,
        offerValue: selectedVariant.offer?.value,
      })
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12">
        {/* Left - Image Gallery */}
        <div className="space-y-4 min-w-0">
          {/* Main Image */}
          <Card className="py-0 overflow-hidden">
            <div className="relative aspect-square bg-linear-to-br from-muted/20 to-muted/40">
              {(offerLabel || product.isNewArrival || product.isBestSelling) && (
                <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center gap-1.5">
                  {offerLabel && (
                    <Badge variant="destructive" className="text-xs px-2.5 py-1">
                      {offerLabel}
                    </Badge>
                  )}
                  {product.isNewArrival && (
                    <Badge className="border-transparent bg-success text-white text-xs px-2.5 py-1">
                      New Arrival
                    </Badge>
                  )}
                  {product.isBestSelling && (
                    <Badge className="border-transparent bg-warning text-white text-xs px-2.5 py-1">
                      Best Seller
                    </Badge>
                  )}
                </div>
              )}
              {currentImage ? (
                <Image
                  src={currentImage}
                  alt={product.title}
                  fill
                  className="object-contain p-6 transition-transform duration-300 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  No image available
                </div>
              )}
            </div>
          </Card>

          {/* Thumbnails */}
          {variantImages.length > 1 && (
            <div className="relative">
              {/* Prev arrow */}
              {canScrollLeft && (
                <button
                  type="button"
                  onClick={() => scrollThumbs("left")}
                  aria-label="Previous images"
                  className="absolute left-0 top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md ring-1 ring-border/50 backdrop-blur-sm transition hover:bg-card"
                >
                  <ChevronLeft className="size-4" />
                </button>
              )}

              <div
                ref={thumbsRef}
                className="flex gap-2 overflow-x-auto pb-1 scrollbar-none"
              >
                {variantImages.map((img, i) => {
                  const isActive = i === selectedImageIndex;

                  return (
                    <button
                      key={`${selectedVariantId}-${i}`}
                      onClick={() => setSelectedImageIndex(i)}
                      className={`relative size-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                        isActive
                          ? "border-primary ring-2 ring-primary/20 shadow-sm"
                          : "border-border/40 hover:border-border hover:shadow-sm"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.title} - ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Next arrow */}
              {canScrollRight && (
                <button
                  type="button"
                  onClick={() => scrollThumbs("right")}
                  aria-label="Next images"
                  className="absolute right-0 top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md ring-1 ring-border/50 backdrop-blur-sm transition hover:bg-card"
                >
                  <ChevronRight className="size-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right - Product Info */}
        <div className="flex flex-col">
          {/* Display ID */}
          <p className="text-xs font-mono text-muted-foreground mb-1">
            {product.displayId}
          </p>
          {/* Title */}
          <h1 className="text-xl sm:text-2xl font-normal text-foreground leading-snug">
            {product.title}
          </h1>

          {/* Brand */}
          <Link
            href={`/products/brand/${encodeURIComponent(product.brand.name)}`}
            className="mt-1.5 text-sm text-primary hover:text-primary/80 hover:underline"
          >
            Visit the {product.brand.name} Store
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <span className="text-sm font-medium text-foreground">
              {Number(product.averageRating).toFixed(1)}
            </span>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`size-4 ${
                    i < Math.round(Number(product.averageRating))
                      ? "fill-warning text-warning"
                      : "fill-muted text-muted"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.category.name}
            </span>
          </div>

          <Separator className="my-4" />

          {/* Price */}
          <div>
            <span className="text-3xl font-medium text-foreground">
              £{hasDiscount
                ? selectedVariant.discountedPrice!.toLocaleString()
                : (selectedVariant?.price?.toLocaleString() ?? product.startingFromPrice.toLocaleString())}
            </span>
          </div>
          {hasDiscount && (
            <p className="mt-1 text-sm text-muted-foreground">
              List Price:{" "}
              <span className="line-through">
                £{selectedVariant.price.toLocaleString()}
              </span>
            </p>
          )}

          {/* Stock */}
          {selectedVariant && (
            <div className="mt-3">
              {selectedVariant.stock > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1.5 text-sm font-medium text-success">
                    <CheckCircle2 className="size-4" />
                    In Stock ({selectedVariant.stock})
                  </span>
                  {selectedVariant.stock <= 3 && (
                    <Badge className="border-transparent bg-warning/15 text-warning">
                      Limited Stock
                    </Badge>
                  )}
                </div>
              ) : (
                <span className="flex items-center gap-1.5 text-sm font-medium text-destructive">
                  <XCircle className="size-4" />
                  Out of Stock
                </span>
              )}
            </div>
          )}

          <Separator className="my-4" />

          {/* Variant stepper */}
          {variants.length > 1 && (
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Variant{" "}
                <span className="font-medium text-foreground">
                  {selectedVariantIndex + 1}
                </span>{" "}
                of {variants.length}
              </span>
              <div className="flex items-center gap-1.5">
                <Button
                  size="icon-sm"
                  aria-label="Previous variant"
                  disabled={selectedVariantIndex <= 0}
                  onClick={() => selectVariantByOffset(-1)}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  <ChevronLeft />
                </Button>
                <Button
                  size="icon-sm"
                  aria-label="Next variant"
                  disabled={selectedVariantIndex >= variants.length - 1}
                  onClick={() => selectVariantByOffset(1)}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  <ChevronRight />
                </Button>
              </div>
            </div>
          )}

          {/* Specs Table with inline variant selectors */}
          {selectedVariant && (
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-border/40">
                  <td className="py-2 pr-6 font-bold text-foreground whitespace-nowrap">Variant ID</td>
                  <td className="py-2 text-foreground font-mono text-xs">
                    {selectedVariant.displayId}
                  </td>
                </tr>
                <tr className="border-b border-border/40">
                  <td className="py-2 pr-6 font-bold text-foreground whitespace-nowrap">Brand</td>
                  <td className="py-2 text-foreground">{product.brand.name}</td>
                </tr>
                {selectedVariant.model && (
                  <tr className="border-b border-border/40">
                    <td className="py-2 pr-6 font-bold text-foreground whitespace-nowrap">Model Name</td>
                    <td className="py-2 text-foreground">{selectedVariant.model}</td>
                  </tr>
                )}
                {availableAttributes.map((attr) => (
                  <tr key={attr.key} className="border-b border-border/40">
                    <td className="py-2 pr-6 font-bold text-foreground whitespace-nowrap align-top">
                      {attr.label}
                    </td>
                    <td className="py-1.5">
                      <div className="flex flex-wrap gap-1.5">
                        {attr.values.map((value) => {
                          const isSelected =
                            (selectedVariant[attr.key] as string) === value;

                          return (
                            <button
                              key={value}
                              onClick={() => selectByAttribute(attr.key, value)}
                              className={`inline-flex items-center gap-1.5 rounded-md text-xs font-medium transition-all duration-150 cursor-pointer px-2.5 py-0.5 ${
                                isSelected
                                  ? "bg-primary text-primary-foreground shadow-sm"
                                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                              }`}
                            >
                              {value}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                ))}
                {availableColors.length > 0 && (
                  <tr className="border-b border-border/40">
                    <td className="py-2 pr-6 font-bold text-foreground whitespace-nowrap align-top">
                      Color
                    </td>
                    <td className="py-1.5">
                      <div className="flex flex-wrap gap-1.5">
                        {availableColors.map((c) => {
                          const isSelected =
                            selectedVariant.colorCode === c.code;
                          return (
                            <button
                              key={c.code}
                              onClick={() => selectByColorCode(c.code)}
                              title={c.name}
                              className={`inline-flex items-center gap-1.5 rounded-md text-xs font-medium transition-all duration-150 cursor-pointer p-1 pr-2 ${
                                isSelected
                                  ? "ring-2 ring-primary ring-offset-1"
                                  : "ring-1 ring-border hover:ring-foreground/40"
                              }`}
                            >
                              <span
                                className="size-6 rounded-full border border-border/50 shrink-0"
                                style={{ backgroundColor: c.code }}
                              />
                              <span className="text-foreground">{c.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                )}
                <tr className="border-b border-border/40">
                  <td className="py-2 pr-6 font-bold text-foreground whitespace-nowrap">Condition</td>
                  <td className="py-2 text-foreground">
                    {CONDITION_DESCRIPTIONS[selectedVariant.condition] ? (
                      <Popover>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            aria-label={`About the ${CONDITION_LABELS[selectedVariant.condition] ?? selectedVariant.condition} condition`}
                            className="inline-flex items-center gap-1.5 rounded-md font-medium text-foreground underline decoration-dotted underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                          >
                            {CONDITION_LABELS[selectedVariant.condition] ?? selectedVariant.condition}
                            <Info className="size-3.5 text-muted-foreground" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent
                          align="start"
                          className="w-80 max-w-[calc(100vw-2rem)] p-4"
                        >
                          <p className="text-sm font-semibold text-foreground">
                            {CONDITION_LABELS[selectedVariant.condition] ?? selectedVariant.condition}
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {CONDITION_DESCRIPTIONS[selectedVariant.condition]
                              .split("\n")
                              .map((line, i) => (
                                <li
                                  key={i}
                                  className="flex gap-2 text-xs leading-relaxed text-muted-foreground"
                                >
                                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary/60" />
                                  <span>{line}</span>
                                </li>
                              ))}
                          </ul>
                          <Link
                            href="/product-condition-guide"
                            className="mt-3 inline-flex items-center gap-1 border-t border-border/60 pt-3 text-xs font-medium text-primary hover:underline"
                          >
                            View full condition guide
                            <span aria-hidden>→</span>
                          </Link>
                        </PopoverContent>
                      </Popover>
                    ) : (
                      <span className="font-medium">
                        {CONDITION_LABELS[selectedVariant.condition] ?? selectedVariant.condition}
                      </span>
                    )}
                  </td>
                </tr>
                {selectedVariant.others &&
                  typeof selectedVariant.others === "object" &&
                  Object.entries(selectedVariant.others)
                    .filter(([, value]) => value != null && String(value).trim() !== "")
                    .map(([key, value]) => (
                      <tr key={key} className="border-b border-border/40">
                        <td className="py-2 pr-6 font-bold text-foreground whitespace-nowrap">
                          {key}
                        </td>
                        <td className="py-2 text-foreground">{String(value)}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          )}

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {product.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="text-[11px] font-normal text-muted-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Add to Cart */}
          {selectedVariant && (
            <Button
              size="lg"
              className="mt-5 w-full bg-primary cursor-pointer"
              disabled={selectedVariant.stock <= 0 || isAddingToCart}
              onClick={() => {
                if (!isLoggedIn) {
                  // Send the user to login and bring them back to this product.
                  toast.info("Log in to add items to your cart");
                  router.push(
                    `/login?redirect=${encodeURIComponent(pathname)}`,
                  );
                  return;
                }

                startAddToCart(async () => {
                  await addCartItem(selectedVariant.id);
                  router.refresh();
                });
              }}
            >
              {isAddingToCart ? <Loader2 className="animate-spin" /> : <ShoppingCart />}
              {isAddingToCart ? "Adding..." : "Add to Cart"}
            </Button>
          )}
        </div>
      </div>

      {/* Description */}
      {product.description && (
        <div className="mt-12">
          <Card className="py-0 overflow-hidden">
            <div className="px-6 py-4 border-b bg-muted/20">
              <h2 className="text-lg font-semibold text-foreground">Product Description</h2>
            </div>
            <CardContent className="py-6">
              <div
                className="tiptap max-w-none text-muted-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;