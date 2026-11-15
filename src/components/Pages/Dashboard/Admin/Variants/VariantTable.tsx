"use client";

import { adminTable } from "@/components/Shared/UI/adminTable";
import { unassignOffer } from "@/actions/offer.action";
import { softDeleteVariant } from "@/actions/variant.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { TVariantProps } from "@/types";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  Pencil,
  Search,
  Tag,
  BookmarkX,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import AssignOfferDialog from "./AssignOfferDialog";
import VariantCard from "./VariantCard";
import VariantStatusToggle from "./VariantStatusToggle";

const ITEMS_PER_PAGE = 10;

type PendingAction = {
  variantId: string;
  model: string;
  offerId?: string;
  offerName?: string;
  type: "delete" | "assign-offer" | "unassign-offer";
};

const VariantTable = ({ variants }: { variants: TVariantProps[] }) => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null,
  );
  const [duplicatingId, setDuplicatingId] = useState<string | null>(null);
  const totalPages = Math.ceil(variants.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedVariants = variants.slice(startIndex, endIndex);

  // Build a unique SKU by appending -duplicate-N (incrementing until free).
  const buildDuplicateSku = (sku: string) => {
    const base = (sku || "VARIANT").replace(/-duplicate-\d+$/i, "");
    const existing = new Set(variants.map((v) => v.sku));
    let n = 1;
    let next = `${base}-duplicate-${n}`;
    while (existing.has(next)) {
      n += 1;
      next = `${base}-duplicate-${n}`;
    }
    return next;
  };

  // Duplicate copies the variant's values into the create form (prefilled via
  // query params). Nothing is saved until the admin submits that form.
  const handleDuplicate = (variant: TVariantProps) => {
    if (duplicatingId) return;
    const newSku = buildDuplicateSku(variant.sku ?? "");
    setDuplicatingId(variant.id);
    router.push(
      `/admin-dashboard/products/${variant.product.id}/variants/new` +
        `?duplicateFrom=${variant.id}&sku=${encodeURIComponent(newSku)}`,
    );
  };

  return (
    <>
      <div className={adminTable.card}>
        {/* Mobile Card View - Hidden on desktop */}
        <div className="md:hidden p-4">
          {paginatedVariants.length > 0 ? (
            paginatedVariants.map((variant, index) => (
              <VariantCard
                key={variant.id}
                variant={variant}
                index={index}
                startIndex={startIndex}
                viewHref={`/admin-dashboard/products/${variant.product.id}/variants/${variant.id}`}
                onAssignOffer={() =>
                  setPendingAction({
                    variantId: variant.id,
                    model: variant.model,
                    type: "assign-offer",
                  })
                }
                onUnassignOffer={() =>
                  setPendingAction({
                    variantId: variant.id,
                    model: variant.model,
                    offerId: variant.offer?.id,
                    offerName: variant.offer?.name,
                    type: "unassign-offer",
                  })
                }
                editHref={`/admin-dashboard/products/${variant.product.id}/variants/${variant.id}/edit`}
                onDuplicate={() => handleDuplicate(variant)}
                isDuplicating={duplicatingId === variant.id}
                onDelete={() =>
                  setPendingAction({
                    variantId: variant.id,
                    model: variant.model,
                    type: "delete",
                  })
                }
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-foreground font-medium mb-1">
                No variants found
              </p>
              <p className="text-muted-foreground text-sm">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>

        {/* Desktop Table View - Hidden on mobile */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={adminTable.headRow}>
                <th className={`${adminTable.th} w-12`}>
                  #
                </th>
                <th className={`${adminTable.th}`}>
                  Display ID
                </th>
                <th className={`${adminTable.th}`}>
                  Image
                </th>
                <th className={`${adminTable.th}`}>
                  SKU
                </th>
                <th className={`${adminTable.th}`}>
                  Model
                </th>
                <th className={`${adminTable.th}`}>
                  Price
                </th>
                <th className={`${adminTable.th}`}>
                  Offer
                </th>
                <th className={`${adminTable.th}`}>
                  Stock
                </th>
                <th className={`${adminTable.th}`}>
                  Status
                </th>
                <th className={`${adminTable.th} text-center`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedVariants.length > 0 ? (
                paginatedVariants.map((variant, index) => (
                  <tr
                    key={variant.id}
                    className={`${adminTable.row}`}
                  >
                    <td className={adminTable.tdMuted}>
                      {startIndex + index + 1}
                    </td>
                    <td className={`${adminTable.td} font-medium`}>
                      {variant.displayId}
                    </td>
                    <td className={adminTable.td}>
                      <img
                        src={variant.images?.[0] || "/placeholder.svg"}
                        alt={variant.model}
                        className="w-12 h-12 rounded object-cover border border-border"
                      />
                    </td>
                    <td className={adminTable.tdMuted}>
                      {variant.sku}
                    </td>
                    <td className={`${adminTable.td} max-w-xs truncate font-medium`}>
                      {variant.model}
                    </td>
                    <td className={adminTable.td}>
                      {variant.discountedPrice != null ? (
                        <div>
                          <span className="font-semibold text-foreground">
                            £{variant.discountedPrice.toFixed(2)}
                          </span>
                          <span className="ml-1.5 text-muted-foreground line-through text-xs">
                            £{variant.price.toFixed(2)}
                          </span>
                        </div>
                      ) : (
                        <span className="font-semibold text-foreground">
                          £{variant.price.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td className={adminTable.td}>
                      {variant.offer ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">
                          <Tag className="w-3 h-3" />
                          {variant.offer.name} (
                          {variant.offer.type === "PERCENTAGE"
                            ? `${variant.offer.value}%`
                            : `£${variant.offer.value.toFixed(2)}`}
                          )
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className={adminTable.tdMuted}>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        {variant.stock}
                      </span>
                    </td>
                    <td className={adminTable.td}>
                      <VariantStatusToggle
                        variantId={variant.id}
                        isActive={variant.isActive}
                      />
                    </td>
                    <td className={`${adminTable.td} text-center`}>
                      <ActionMenu
                        actions={[
                          {
                            icon: Eye,
                            label: "View Variant",
                            color: "text-primary",
                            href: `/admin-dashboard/products/${variant.product.id}/variants/${variant.id}`,
                          },
                          {
                            icon: Tag,
                            label: "Assign Offer",
                            color: "text-success",
                            onClick: () =>
                              setPendingAction({
                                variantId: variant.id,
                                model: variant.model,
                                type: "assign-offer",
                              }),
                          },
                          ...(variant.offer
                            ? [
                                {
                                  icon: BookmarkX,
                                  label: "Unassign Offer",
                                  color: "text-warning",
                                  onClick: () =>
                                    setPendingAction({
                                      variantId: variant.id,
                                      model: variant.model,
                                      offerId: variant.offer!.id,
                                      offerName: variant.offer!.name,
                                      type: "unassign-offer" as const,
                                    }),
                                },
                              ]
                            : []),
                          {
                            icon: Pencil,
                            label: "Edit Variant",
                            color: "text-primary",
                            href: `/admin-dashboard/products/${variant.product.id}/variants/${variant.id}/edit`,
                          },
                          {
                            icon: Copy,
                            label:
                              duplicatingId === variant.id
                                ? "Duplicating..."
                                : "Duplicate Variant",
                            color: "text-primary",
                            onClick: () => handleDuplicate(variant),
                          },
                          {
                            icon: Trash2,
                            label: "Delete Variant",
                            color: "text-destructive",
                            onClick: () =>
                              setPendingAction({
                                variantId: variant.id,
                                model: variant.model,
                                type: "delete",
                              }),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-foreground font-medium mb-1">
                        No variants found
                      </p>
                      <p className="text-muted-foreground text-sm">
                        Try adjusting your search or filters
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {variants.length > 0 && (
          <div className={adminTable.footer}>
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-border rounded-lg hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              </button>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
                className="p-2 border border-border rounded-lg hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Empty State */}
      {variants.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
            <svg
              className="h-6 w-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
          </div>
          <p className="text-center text-muted-foreground font-medium">
            No variants found
          </p>
          <p className="text-center text-muted-foreground text-sm mt-1">
            Get started by adding your first variant
          </p>
        </div>
      )}

      {/* Confirmation dialogs: rendered once, opened via state */}
      <ConfirmDialog
        open={pendingAction?.type === "delete"}
        onOpenChange={(open) => !open && setPendingAction(null)}
        title="Delete Variant"
        description={`Are you sure you want to delete "${pendingAction?.model}"? This action cannot be undone.`}
        confirmLabel="Delete"
        confirmClassName="bg-destructive hover:bg-destructive/90 text-white"
        onConfirm={() => softDeleteVariant(pendingAction!.variantId)}
      />

      {/* Unassign Offer Confirmation */}
      <ConfirmDialog
        open={pendingAction?.type === "unassign-offer"}
        onOpenChange={(open) => !open && setPendingAction(null)}
        title="Unassign Offer"
        description={`Are you sure you want to unassign "${pendingAction?.offerName}" from "${pendingAction?.model}"?`}
        confirmLabel="Unassign"
        confirmClassName="bg-warning hover:bg-warning/90 text-white"
        onConfirm={() =>
          unassignOffer(pendingAction!.offerId!, {
            variantIds: [pendingAction!.variantId],
          })
        }
      />

      {/* Assign Offer Dialog */}
      <AssignOfferDialog
        open={pendingAction?.type === "assign-offer"}
        onOpenChange={(open) => !open && setPendingAction(null)}
        variantId={pendingAction?.variantId ?? ""}
        variantModel={pendingAction?.model ?? ""}
      />
    </>
  );
};

export default VariantTable;
