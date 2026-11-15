"use client";

import { openUrlModal } from "@/lib/urlModal";
import { deleteOffer, unassignOffer } from "@/actions/offer.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { TOfferProps } from "@/types/offer.type";
import { Pencil, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type PendingAction =
  | { type: "delete" }
  | { type: "unassign"; variantId: string; variantModel: string };

const OfferDetail = ({ offer }: { offer: TOfferProps }) => {
  const router = useRouter();
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  const formatValue = () => {
    return offer.type === "PERCENTAGE"
      ? `${offer.value}%`
      : `£${offer.value.toFixed(2)}`;
  };

  return (
    <>
      <div className="w-full bg-card rounded-lg border border-border">
        {/* Top Section: Title + Status + Actions */}
        <div className="p-4 md:p-6 border-b border-border">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                {offer.name}
              </h2>
              <div className="flex items-center gap-3 mt-3">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    offer.isActive
                      ? "bg-success/10 text-success"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {offer.isActive ? "● Active" : "○ Inactive"}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {offer.type === "PERCENTAGE" ? "Percentage" : "Fixed Amount"}
                </span>
              </div>
            </div>
            <ActionMenu
              actions={[
                {
                  icon: Pencil,
                  label: "Edit Offer",
                  color: "text-pink-600",
                  onClick: () => openUrlModal({ edit: offer.id }),
                },
                {
                  icon: Trash2,
                  label: "Delete Offer",
                  color: "text-destructive",
                  onClick: () => setPendingAction({ type: "delete" }),
                },
              ]}
            />
          </div>
        </div>

        {/* Details Grid */}
        <div className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-muted-foreground font-semibold mb-1">Type</p>
              <p className="text-sm text-foreground">
                {offer.type === "PERCENTAGE" ? "Percentage" : "Fixed Amount"}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground font-semibold mb-1">Value</p>
              <p className="text-lg font-semibold text-foreground">
                {formatValue()}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground font-semibold mb-1">
                Created At
              </p>
              <p className="text-sm text-foreground">
                {new Date(offer.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground font-semibold mb-1">
                Updated At
              </p>
              <p className="text-sm text-foreground">
                {new Date(offer.updatedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Assignments Section */}
        <div className="border-t border-border p-4 md:p-6">
          <h3 className="text-sm font-semibold text-foreground mb-4">
            Assigned Variants ({offer.assignments.length})
          </h3>

          {offer.assignments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-muted/50 border-b border-border">
                    <th className="px-4 py-2 text-left text-xs font-semibold text-foreground">
                      #
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-foreground">
                      SKU
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-foreground">
                      Model
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-foreground">
                      Price
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-foreground">
                      Starts At
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-foreground">
                      Ends At
                    </th>
                    <th className="px-4 py-2 text-center text-xs font-semibold text-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {offer.assignments.map((assignment, index) => (
                    <tr
                      key={assignment.id}
                      className="border-b border-border hover:bg-muted/50 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {index + 1}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-foreground">
                        {assignment.variant.sku}
                      </td>
                      <td className="px-4 py-3 text-sm text-foreground">
                        {assignment.variant.model}
                      </td>
                      <td className="px-4 py-3 text-sm font-semibold text-foreground">
                        £{assignment.variant.price.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-sm text-foreground">
                        {new Date(assignment.startsAt).toLocaleString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          }
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-foreground">
                        {assignment.endsAt
                          ? new Date(assignment.endsAt).toLocaleString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                hour: "numeric",
                                minute: "2-digit",
                              }
                            )
                          : "—"}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() =>
                            setPendingAction({
                              type: "unassign",
                              variantId: assignment.variantId,
                              variantModel: assignment.variant.model,
                            })
                          }
                          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-warning hover:bg-warning/5 rounded transition-colors cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                          Unassign
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <p className="text-muted-foreground text-sm">
                No variants assigned to this offer yet.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        open={pendingAction?.type === "delete"}
        onOpenChange={(open) => !open && setPendingAction(null)}
        title="Delete Offer"
        description={`Are you sure you want to delete "${offer.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={async () => {
          const res = await deleteOffer(offer.id);
          if (!res?.error) {
            router.push("/admin-dashboard/offers");
          }
          return res;
        }}
      />

      <ConfirmDialog
        open={pendingAction?.type === "unassign"}
        onOpenChange={(open) => !open && setPendingAction(null)}
        title="Unassign Variant"
        description={`Are you sure you want to unassign "${pendingAction?.type === "unassign" ? pendingAction.variantModel : ""}" from this offer?`}
        confirmLabel="Unassign"
        confirmClassName="bg-warning hover:bg-warning/90 text-white"
        onConfirm={() =>
          unassignOffer(offer.id, {
            variantIds: [
              (pendingAction as { type: "unassign"; variantId: string })
                .variantId,
            ],
          })
        }
      />
    </>
  );
};

export default OfferDetail;