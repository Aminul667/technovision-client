"use client";

import { softDeleteProduct } from "@/actions/product.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import OfferChip from "./OfferChip";
import { TProductProps } from "@/types/product.type";
import {
  Box,
  Calendar,
  Eye,
  FilePlus,
  Layers,
  Pencil,
  Sparkles,
  Star,
  Tag,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type PendingAction = {
  type: "delete";
};

const ProductDetail = ({ product }: { product: TProductProps }) => {
  const router = useRouter();
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  return (
    <>
      <div className="w-full overflow-hidden bg-card rounded-xl border border-border shadow-sm">
        {/* Hero Section */}
        <div className="relative bg-linear-to-r from-muted/50 to-background p-5 md:p-8 border-b border-border">
          <div className="flex gap-5 md:gap-8">
            <img
              src={product.thumbnail || "/placeholder.svg"}
              alt={product.title}
              className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover border border-border shadow-sm shrink-0"
            />
            <div className="flex-1 min-w-0 overflow-hidden">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono text-muted-foreground mb-1">
                    {product.displayId}
                  </p>
                  <h2 className="text-xl md:text-2xl font-bold text-foreground wrap-break-word line-clamp-2">
                    {product.title}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1 truncate">
                    {product.slug}
                  </p>
                </div>
                <div className="shrink-0">
                  <ActionMenu
                    actions={[
                      {
                        icon: Pencil,
                        label: "Edit Product",
                        color: "text-pink-600",
                        href: `/admin-dashboard/products/${product.id}/edit`,
                      },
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
                        icon: Trash2,
                        label: "Delete Product",
                        color: "text-destructive",
                        onClick: () => setPendingAction({ type: "delete" }),
                      },
                    ]}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    product.status === "active"
                      ? "bg-success/5 text-success ring-1 ring-success/20"
                      : "bg-muted text-muted-foreground ring-1 ring-border"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      product.status === "active"
                        ? "bg-success"
                        : "bg-muted-foreground/60"
                    }`}
                  />
                  {product.status.charAt(0).toUpperCase() +
                    product.status.slice(1)}
                </span>
                {product.isDeleted && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/5 text-destructive ring-1 ring-destructive/20">
                    Archived
                  </span>
                )}
                {product.isNewArrival && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/5 text-primary ring-1 ring-primary/20">
                    <Sparkles className="w-3 h-3" />
                    New Arrival
                  </span>
                )}
                {product.isBestSelling && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-warning/5 text-warning ring-1 ring-warning/20">
                    <TrendingUp className="w-3 h-3" />
                    Best Selling
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/5 text-primary ring-1 ring-primary/20">
                  <Layers className="w-3 h-3" />
                  {product.variantCount} variant
                  {product.variantCount !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border border-b border-border">
          <div className="p-4 md:p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-1">
              <Tag className="w-3.5 h-3.5" />
              <span className="text-xs font-medium uppercase tracking-wide">
                Price
              </span>
            </div>
            {product.startingFromDiscountedPrice != null ? (
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-baseline justify-center gap-2">
                  <p className="text-lg font-bold text-foreground">
                    £{product.startingFromDiscountedPrice.toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground line-through">
                    £{product.startingFromPrice.toFixed(2)}
                  </p>
                </div>
                <OfferChip product={product} />
              </div>
            ) : (
              <p className="text-lg font-bold text-foreground">
                £{product.startingFromPrice.toFixed(2)}
              </p>
            )}
          </div>
          <div className="p-4 md:p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-1">
              <Star className="w-3.5 h-3.5" />
              <span className="text-xs font-medium uppercase tracking-wide">
                Rating
              </span>
            </div>
            <p className="text-lg font-bold text-foreground">
              {product.averageRating}
            </p>
          </div>
          <div className="p-4 md:p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-1">
              <Box className="w-3.5 h-3.5" />
              <span className="text-xs font-medium uppercase tracking-wide">
                Category
              </span>
            </div>
            <p className="text-sm font-semibold text-foreground truncate">
              {product.category?.name || "—"}
            </p>
          </div>
          <div className="p-4 md:p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-1">
              <span className="text-xs font-medium uppercase tracking-wide">
                Brand
              </span>
            </div>
            <p className="text-sm font-semibold text-foreground truncate">
              {product.brand?.name || "—"}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="p-5 md:p-8 border-b border-border">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Description
          </h3>
          <div
            className="tiptap text-sm text-muted-foreground leading-relaxed prose prose-sm max-w-none overflow-hidden wrap-break-word"
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        </div>

        {/* Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="p-5 md:p-8 border-b border-border">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2.5 py-1 rounded-md bg-muted text-sm text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Timestamps */}
        <div className="px-5 md:px-8 py-4 bg-muted/50 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Created{" "}
            {new Date(product.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Updated{" "}
            {new Date(product.updatedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        open={pendingAction?.type === "delete"}
        onOpenChange={(open) => !open && setPendingAction(null)}
        title="Delete Product"
        description={`Are you sure you want to delete "${product.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={async () => {
          const res = await softDeleteProduct(product.id);
          if (!res?.error) {
            router.push("/admin-dashboard/products");
          }
          return res;
        }}
      />
    </>
  );
};

export default ProductDetail;
