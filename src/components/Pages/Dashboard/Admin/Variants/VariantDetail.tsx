"use client";

import { unassignOffer } from "@/actions/offer.action";
import { softDeleteVariant } from "@/actions/variant.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { CONDITION_LABELS } from "@/constants/productCondition";
import { TVariantProps } from "@/types/variant.type";
import Link from "next/link";
import {
  BookmarkX,
  Calendar,
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  Package,
  Pencil,
  Tag,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AssignOfferDialog from "./AssignOfferDialog";
import VariantStatusToggle from "./VariantStatusToggle";

type PendingAction = {
  type: "delete" | "assign-offer" | "unassign-offer";
};

const VariantDetail = ({
  variant,
  productId,
}: {
  variant: TVariantProps;
  productId: string;
}) => {
  const router = useRouter();
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  const variantsPath = `/admin-dashboard/products/${productId}/variants`;

  const specs = [
    variant.ram && { label: "RAM", value: variant.ram, icon: MemoryStick },
    variant.storage && {
      label: "Storage",
      value: variant.storage,
      icon: HardDrive,
    },
    variant.processor && {
      label: "Processor",
      value: variant.processor,
      icon: Cpu,
    },
    variant.screenSize && {
      label: "Screen Size",
      value: variant.screenSize,
      icon: Monitor,
    },
    variant.cpuCore && {
      label: "CPU Core",
      value: variant.cpuCore,
      icon: Cpu,
    },
    variant.gpuCore && {
      label: "GPU Core",
      value: variant.gpuCore,
      icon: Cpu,
    },
  ].filter(Boolean) as { label: string; value: string; icon: typeof Cpu }[];

  return (
    <>
      <div className="w-full overflow-hidden bg-card rounded-xl border border-border shadow-sm">
        {/* Hero Section */}
        <div className="relative bg-linear-to-r from-muted/50 to-background p-5 md:p-8 border-b border-border">
          <div className="flex gap-5 md:gap-8">
            <img
              src={variant.images?.[0] || "/placeholder.svg"}
              alt={variant.model}
              className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover border border-border shadow-sm shrink-0"
            />
            <div className="flex-1 min-w-0 overflow-hidden">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono text-muted-foreground mb-1">
                    {variant.displayId}
                  </p>
                  <h2 className="text-xl md:text-2xl font-bold text-foreground wrap-break-word line-clamp-2">
                    {variant.model}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1 truncate">
                    SKU: {variant.sku}
                  </p>
                </div>
                <div className="shrink-0">
                  <ActionMenu
                    actions={[
                      {
                        icon: Tag,
                        label: "Assign Offer",
                        color: "text-success",
                        onClick: () =>
                          setPendingAction({ type: "assign-offer" }),
                      },
                      ...(variant.offer
                        ? [
                            {
                              icon: BookmarkX,
                              label: "Unassign Offer",
                              color: "text-warning",
                              onClick: () =>
                                setPendingAction({ type: "unassign-offer" }),
                            },
                          ]
                        : []),
                      {
                        icon: Pencil,
                        label: "Edit Variant",
                        color: "text-pink-600",
                        href: `${variantsPath}/${variant.id}/edit`,
                      },
                      {
                        icon: Trash2,
                        label: "Delete Variant",
                        color: "text-destructive",
                        onClick: () => setPendingAction({ type: "delete" }),
                      },
                    ]}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <VariantStatusToggle
                  variantId={variant.id}
                  isActive={variant.isActive}
                />
                {variant.isDeleted && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-destructive/5 text-destructive ring-1 ring-destructive/20">
                    Archived
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/5 text-primary ring-1 ring-primary/20">
                  {CONDITION_LABELS[variant.condition] ?? variant.condition}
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
            {variant.discountedPrice != null ? (
              <div className="flex items-baseline justify-center gap-2">
                <p className="text-lg font-bold text-foreground">
                  £{variant.discountedPrice.toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground line-through">
                  £{variant.price.toFixed(2)}
                </p>
              </div>
            ) : (
              <p className="text-lg font-bold text-foreground">
                ${variant.price.toFixed(2)}
              </p>
            )}
          </div>
          <div className="p-4 md:p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-1">
              <Package className="w-3.5 h-3.5" />
              <span className="text-xs font-medium uppercase tracking-wide">
                Stock
              </span>
            </div>
            <p className="text-lg font-bold text-foreground">
              {variant.stock} <span className="text-sm font-normal text-muted-foreground">units</span>
            </p>
          </div>
          {(variant.colorName || variant.colorCode) && (
            <div className="p-4 md:p-5 text-center">
              <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-1">
                <span className="text-xs font-medium uppercase tracking-wide">
                  Color
                </span>
              </div>
              <div className="flex items-center justify-center gap-2">
                {variant.colorCode && (
                  <div
                    className="w-5 h-5 rounded-full border border-border shadow-sm"
                    style={{ backgroundColor: variant.colorCode }}
                  />
                )}
                <p className="text-sm font-semibold text-foreground">
                  {variant.colorName ?? variant.colorCode}
                </p>
              </div>
            </div>
          )}
          <div className="p-4 md:p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-muted-foreground mb-1">
              <span className="text-xs font-medium uppercase tracking-wide">
                Product
              </span>
            </div>
            <Link
              href={`/admin-dashboard/products/${variant.product.id}`}
              className="text-sm font-semibold text-primary hover:text-primary/80 hover:underline truncate"
            >
              {variant.product.title}
            </Link>
          </div>
        </div>

        {/* Offer Section */}
        {variant.offer && (
          <div className="p-5 md:px-8 border-b border-border">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Active Offer
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-success/5 text-success ring-1 ring-success/20">
                <Tag className="w-3 h-3" />
                {variant.offer.name}{" "}
                ({variant.offer.type === "PERCENTAGE"
                  ? `${variant.offer.value}%`
                  : `£${variant.offer.value.toFixed(2)}`})
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(variant.offer.startsAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
                {variant.offer.endsAt && (
                  <>
                    {" to "}
                    {new Date(variant.offer.endsAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </>
                )}
              </span>
            </div>
          </div>
        )}

        {/* Specifications */}
        {specs.length > 0 && (
          <div className="p-5 md:px-8 border-b border-border">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Specifications
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 ring-1 ring-border"
                >
                  <spec.icon className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground font-medium">
                      {spec.label}
                    </p>
                    <p className="text-sm font-semibold text-foreground truncate">
                      {spec.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Specifications */}
        {variant.others &&
          typeof variant.others === "object" &&
          Object.keys(variant.others as Record<string, unknown>).length > 0 && (
            <div className="p-5 md:px-8 border-b border-border">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                Other Specifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(
                  variant.others as Record<string, unknown>
                ).map(([key, value]) => (
                  <span
                    key={key}
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-muted/50 text-foreground ring-1 ring-border"
                  >
                    {key}: {String(value)}
                  </span>
                ))}
              </div>
            </div>
          )}

        {/* Images Gallery */}
        {variant.images.length > 1 && (
          <div className="p-5 md:px-8 border-b border-border">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Images
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {variant.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${variant.model} - ${index + 1}`}
                  className="w-24 h-24 rounded-xl object-cover border border-border shadow-sm shrink-0"
                />
              ))}
            </div>
          </div>
        )}

        {/* Timestamps */}
        <div className="px-5 md:px-8 py-4 bg-muted/50 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Created{" "}
            {new Date(variant.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Updated{" "}
            {new Date(variant.updatedAt).toLocaleDateString("en-US", {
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
        title="Delete Variant"
        description={`Are you sure you want to delete "${variant.model}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={async () => {
          const res = await softDeleteVariant(variant.id);
          if (!res?.error) {
            router.push(variantsPath);
          }
          return res;
        }}
      />

      {variant.offer && (
        <ConfirmDialog
          open={pendingAction?.type === "unassign-offer"}
          onOpenChange={(open) => !open && setPendingAction(null)}
          title="Unassign Offer"
          description={`Are you sure you want to unassign "${variant.offer.name}" from "${variant.model}"?`}
          confirmLabel="Unassign"
          confirmClassName="bg-warning hover:bg-warning/90 text-white"
          onConfirm={() =>
            unassignOffer(variant.offer!.id, {
              variantIds: [variant.id],
            })
          }
        />
      )}

      <AssignOfferDialog
        open={pendingAction?.type === "assign-offer"}
        onOpenChange={(open) => !open && setPendingAction(null)}
        variantId={variant.id}
        variantModel={variant.model}
      />
    </>
  );
};

export default VariantDetail;