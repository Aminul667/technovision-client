import ActionMenu from "@/components/Shared/UI/ActionMenu";
import OfferChip from "./OfferChip";
import ProductStatusToggle from "./ProductStatusToggle";
import ProductVariantsPanel from "./ProductVariantsPanel";
import {
  toggleBestSelling,
  toggleNewArrival,
} from "@/actions/product.action";
import { TColorProps, TProductProps } from "@/types/product.type";
import {
  Archive,
  ChevronDown,
  Eye,
  FilePlus,
  Pencil,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const ProductCard = ({
  product,
  colors,
  index,
  startIndex,
}: {
  product: TProductProps;
  colors: TColorProps[];
  index: number;
  startIndex: number;
}) => {
  const [expanded, setExpanded] = useState(false);
  const router = useRouter();

  const handleFlagToggle = async (
    toggle: (productId: string) => Promise<{
      data: { message?: string } | null;
      error: { message: string } | null;
    }>,
  ) => {
    const res = await toggle(product.id);
    if (res?.error) {
      toast.error(res.error.message);
      return;
    }
    toast.success(res?.data?.message ?? "Product updated");
    router.refresh();
  };

  return (
    <div className="p-4 border border-border rounded-lg mb-4 hover:shadow-md transition-shadow">
      <div className="flex gap-4 mb-4">
        <img
          src={product.thumbnail || "/placeholder.svg"}
          alt={product.title}
          className="w-16 h-16 rounded object-cover border border-border"
        />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground font-semibold">
            #ID {startIndex + index + 1}
          </p>
          <p className="text-xs font-mono text-foreground">
            {product.displayId}
          </p>
          <h3 className="font-medium text-sm text-foreground line-clamp-2">
            {product.title}
          </h3>
          {(product.isNewArrival || product.isBestSelling) && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {product.isNewArrival && (
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/5 px-2 py-0.5 text-[11px] font-semibold text-primary ring-1 ring-primary/20">
                  <Sparkles className="size-3" />
                  New Arrival
                </span>
              )}
              {product.isBestSelling && (
                <span className="inline-flex items-center gap-1 rounded-full bg-warning/5 px-2 py-0.5 text-[11px] font-semibold text-warning ring-1 ring-warning/20">
                  <TrendingUp className="size-3" />
                  Best Selling
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-border">
        <div>
          <p className="text-xs text-muted-foreground font-semibold">Category</p>
          <p className="text-sm text-muted-foreground">{product.categoryId}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-semibold">Brand</p>
          <p className="text-sm text-muted-foreground">{product.brandId}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-semibold">Base Price</p>
          {product.startingFromDiscountedPrice != null ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="text-sm font-semibold text-foreground">
                £{product.startingFromDiscountedPrice.toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground line-through">
                £{product.startingFromPrice.toFixed(2)}
              </p>
              <OfferChip product={product} />
            </div>
          ) : (
            <p className="text-sm font-semibold text-foreground">
              £{product.startingFromPrice.toFixed(2)}
            </p>
          )}
        </div>
        <div>
          <p className="text-xs text-muted-foreground font-semibold">Variants</p>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={`Toggle ${product.variantCount} variants`}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
          >
            {product.variantCount}
            <ChevronDown
              className={`size-4 transition-transform ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <ProductStatusToggle productId={product.id} status={product.status} />
        <ActionMenu
          actions={[
            {
              icon: Eye,
              label: "View Variants",
              color: "text-primary",
              href: `/admin-dashboard/products/${product.id}/variants`,
            },
            {
              icon: FilePlus,
              label: "Add Variant",
              color: "text-success",
              href: `/admin-dashboard/products/${product.id}/variants/new`,
            },
            {
              icon: Sparkles,
              label: product.isNewArrival
                ? "Remove New Arrival"
                : "Mark as New Arrival",
              color: product.isNewArrival
                ? "text-muted-foreground"
                : "text-primary",
              onClick: () => handleFlagToggle(toggleNewArrival),
            },
            {
              icon: TrendingUp,
              label: product.isBestSelling
                ? "Remove Best Selling"
                : "Mark as Best Selling",
              color: product.isBestSelling
                ? "text-muted-foreground"
                : "text-warning",
              onClick: () => handleFlagToggle(toggleBestSelling),
            },
            {
              icon: Pencil,
              label: "Edit Product",
              color: "text-pink-600",
              href: `/admin-dashboard/products/${product.id}/edit`,
            },
            {
              icon: Archive,
              label: "Archive Product",
              color: "text-warning",
              onClick: () => console.log("Edit", product.id),
            },
            {
              icon: Trash2,
              label: "Delete Product",
              color: "text-destructive",
              onClick: () => console.log("Delete", product.id),
            },
          ]}
        />
      </div>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-4 border-t border-border pt-3">
            <ProductVariantsPanel
              productId={product.id}
              variants={product.variants}
              colors={colors}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
