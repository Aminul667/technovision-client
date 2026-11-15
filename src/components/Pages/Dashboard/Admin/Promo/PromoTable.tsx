"use client";

import { openUrlModal } from "@/lib/urlModal";
import { adminTable } from "@/components/Shared/UI/adminTable";
import { deletePromo } from "@/actions/promo.action";
import PromoFeatureToggle from "@/components/Pages/Dashboard/Admin/Promo/PromoFeatureToggle";
import PromoStatusToggle from "@/components/Pages/Dashboard/Admin/Promo/PromoStatusToggle";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { TPromoProps } from "@/types";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const ITEMS_PER_PAGE = 10;

const formatValue = (promo: TPromoProps) =>
  promo.type === "PERCENT" ? `${promo.value}%` : `£${promo.value.toFixed(2)}`;

const formatDate = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

const PromoSchedule = ({ promo }: { promo: TPromoProps }) => {
  const starts = formatDate(promo.startsAt);
  const ends = formatDate(promo.endsAt);

  if (!starts && !ends) {
    return <span className="text-muted-foreground">Always on</span>;
  }

  return (
    <span>
      {starts ?? "—"} <span className="text-muted-foreground">→</span> {ends ?? "—"}
    </span>
  );
};

const PromoTable = ({ promos }: { promos: TPromoProps[] }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<TPromoProps | null>(null);

  const router = useRouter();

  const filteredPromos = promos.filter((promo) =>
    promo.title.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPromos.length / ITEMS_PER_PAGE),
  );
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedPromos = filteredPromos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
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
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search by promo title..."
              aria-label="Search by promo title"
              className={adminTable.searchInput}
            />
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden p-4 space-y-3">
          {paginatedPromos.length > 0 ? (
            paginatedPromos.map((promo) => (
              <div
                key={promo.id}
                className="border border-border rounded-lg p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    #{promo.displayId}
                  </span>
                  <div className="flex items-center gap-2">
                    <PromoStatusToggle
                      promoId={promo.id}
                      status={promo.status}
                    />
                    <ActionMenu
                      actions={[
                        {
                          icon: Pencil,
                          label: "Edit Promo",
                          color: "text-pink-600",
                          onClick: () => openUrlModal({ edit: promo.id }),
                        },
                        {
                          icon: Trash2,
                          label: "Delete Promo",
                          color: "text-destructive",
                          onClick: () => setDeleteTarget(promo),
                        },
                      ]}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src={promo.icon || "/placeholder.svg"}
                    alt=""
                    draggable={false}
                    className="h-10 w-10 rounded-lg object-cover border border-border bg-muted/50"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {promo.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      <PromoSchedule promo={promo} />
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {promo.type === "PERCENT" ? "Percentage" : "Fixed Amount"}
                  </span>
                  <span className="text-sm font-semibold text-foreground">
                    {formatValue(promo)}
                  </span>
                  <PromoFeatureToggle
                    promoId={promo.id}
                    isFeatured={promo.isFeatured}
                  />
                </div>
                {promo.actionUrl && (
                  <a
                    href={promo.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary hover:underline cursor-pointer"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span className="truncate max-w-56">{promo.actionUrl}</span>
                  </a>
                )}
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-foreground font-medium mb-1">No promos found</p>
              <p className="text-muted-foreground text-sm">
                {searchTerm
                  ? "Try adjusting your search"
                  : "Get started by creating your first promo"}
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
                  Promo
                </th>
                <th className={`${adminTable.th}`}>
                  Type
                </th>
                <th className={`${adminTable.th}`}>
                  Value
                </th>
                <th className={`${adminTable.th}`}>
                  Featured
                </th>
                <th className={`${adminTable.th}`}>
                  Schedule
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
              {paginatedPromos.length > 0 ? (
                paginatedPromos.map((promo) => (
                  <tr
                    key={promo.id}
                    className={`${adminTable.row}`}
                  >
                    <td className={adminTable.tdMuted}>
                      {promo.displayId}
                    </td>
                    <td className={adminTable.td}>
                      <div className="flex items-center gap-3">
                        <img
                          src={promo.icon || "/placeholder.svg"}
                          alt=""
                          draggable={false}
                          className="h-10 w-10 rounded-lg object-cover border border-border bg-muted/50"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate max-w-52">
                            {promo.title}
                          </p>
                          {promo.actionUrl && (
                            <a
                              href={promo.actionUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-primary hover:underline cursor-pointer"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span className="truncate max-w-52">
                                {promo.actionUrl}
                              </span>
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className={adminTable.tdMuted}>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        {promo.type === "PERCENT"
                          ? "Percentage"
                          : "Fixed Amount"}
                      </span>
                    </td>
                    <td className={`${adminTable.td} font-semibold`}>
                      {formatValue(promo)}
                    </td>
                    <td className={adminTable.tdMuted}>
                      <PromoFeatureToggle
                        promoId={promo.id}
                        isFeatured={promo.isFeatured}
                      />
                    </td>
                    <td className={adminTable.tdMuted}>
                      <PromoSchedule promo={promo} />
                    </td>
                    <td className={adminTable.td}>
                      <PromoStatusToggle
                        promoId={promo.id}
                        status={promo.status}
                      />
                    </td>
                    <td className={`${adminTable.td} text-center`}>
                      <ActionMenu
                        actions={[
                          {
                            icon: Pencil,
                            label: "Edit Promo",
                            color: "text-pink-600",
                            onClick: () => openUrlModal({ edit: promo.id }),
                          },
                          {
                            icon: Trash2,
                            label: "Delete Promo",
                            color: "text-destructive",
                            onClick: () => setDeleteTarget(promo),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-foreground font-medium mb-1">
                        No promos found
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {searchTerm
                          ? "Try adjusting your search"
                          : "Get started by creating your first promo"}
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredPromos.length > 0 && (
          <div className={adminTable.footer}>
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="p-2 border border-border rounded-lg hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              </button>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="p-2 border border-border rounded-lg hover:bg-muted/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Promo"
        description={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={async () => {
          const res = await deletePromo(deleteTarget!.id);
          if (!res?.error) {
            router.refresh();
          }
          return res;
        }}
      />
    </>
  );
};

export default PromoTable;
