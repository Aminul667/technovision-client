"use client";

import { openUrlModal } from "@/lib/urlModal";
import { adminTable } from "@/components/Shared/UI/adminTable";
import { deleteOffer } from "@/actions/offer.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { TOfferProps } from "@/types/offer.type";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ITEMS_PER_PAGE = 10;

const OfferTable = ({ offers }: { offers: TOfferProps[] }) => {
  const [deleteTarget, setDeleteTarget] = useState<TOfferProps | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(offers.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedOffers = offers.slice(startIndex, endIndex);

  const router = useRouter();

  const formatValue = (offer: TOfferProps) => {
    return offer.type === "PERCENTAGE"
      ? `${offer.value}%`
      : `£${offer.value.toFixed(2)}`;
  };

  return (
    <>
      <div className={adminTable.card}>
        {/* Header with Search */}
        <div className={adminTable.toolbar}>
          <div className="relative">
            <Search className={adminTable.searchIcon} />
            <input
              type="text"
              placeholder="Search by offer name..."
              className={adminTable.searchInput}
            />
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden p-4 space-y-3">
          {paginatedOffers.length > 0 ? (
            paginatedOffers.map((offer, index) => (
              <div
                key={offer.id}
                className="border border-border rounded-lg p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    #{startIndex + index + 1}
                  </span>
                  <ActionMenu
                    actions={[
                      {
                        icon: Eye,
                        label: "View Offer",
                        color: "text-primary",
                        href: `/admin-dashboard/offers/${offer.id}`,
                      },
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
                        onClick: () => setDeleteTarget(offer),
                      },
                    ]}
                  />
                </div>
                <p className="text-sm font-medium text-foreground">
                  {offer.name}
                </p>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {offer.type === "PERCENTAGE" ? "Percentage" : "Fixed Amount"}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {formatValue(offer)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      offer.isActive
                        ? "bg-success/10 text-success"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {offer.isActive ? "Active" : "Inactive"}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {offer.assignments.length} assigned
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-foreground font-medium mb-1">No offers found</p>
              <p className="text-muted-foreground text-sm">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={adminTable.headRow}>
                <th className={`${adminTable.th} w-12`}>
                  #
                </th>
                <th className={`${adminTable.th}`}>
                  Offer Name
                </th>
                <th className={`${adminTable.th}`}>
                  Type
                </th>
                <th className={`${adminTable.th}`}>
                  Value
                </th>
                <th className={`${adminTable.th}`}>
                  Assignments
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
              {paginatedOffers.length > 0 ? (
                paginatedOffers.map((offer, index) => (
                  <tr
                    key={offer.id}
                    className={`${adminTable.row}`}
                  >
                    <td className={adminTable.tdMuted}>
                      {startIndex + index + 1}
                    </td>
                    <td className={`${adminTable.td} font-medium`}>
                      {offer.name}
                    </td>
                    <td className={adminTable.tdMuted}>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        {offer.type === "PERCENTAGE"
                          ? "Percentage"
                          : "Fixed Amount"}
                      </span>
                    </td>
                    <td className={`${adminTable.td} font-semibold`}>
                      {formatValue(offer)}
                    </td>
                    <td className={adminTable.tdMuted}>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        {offer.assignments.length}
                      </span>
                    </td>
                    <td className={adminTable.td}>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          offer.isActive
                            ? "bg-success/10 text-success"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        {offer.isActive ? "● Active" : "○ Inactive"}
                      </span>
                    </td>
                    <td className={`${adminTable.td} text-center`}>
                      <ActionMenu
                        actions={[
                          {
                            icon: Eye,
                            label: "View Offer",
                            color: "text-primary",
                            href: `/admin-dashboard/offers/${offer.id}`,
                          },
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
                            onClick: () => setDeleteTarget(offer),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-foreground font-medium mb-1">
                        No offers found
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
        {offers.length > 0 && (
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
      {offers.length === 0 && (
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
            No offers found
          </p>
          <p className="text-center text-muted-foreground text-sm mt-1">
            Get started by adding your first offer
          </p>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Offer"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={async () => {
          const res = await deleteOffer(deleteTarget!.id);
          if (!res?.error) {
            router.push("/admin-dashboard/offers");
          }
          return res;
        }}
      />
    </>
  );
};

export default OfferTable;