"use client";

import RowsPerPageSelect from "@/components/Shared/UI/RowsPerPageSelect";
import { deleteColor } from "@/actions/color.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { openUrlModal } from "@/lib/urlModal";
import PaginationControl from "@/components/Shared/UI/PaginationControl";
import useDebounce from "@/hooks/useDebounce";
import { TColorProps } from "@/types/product.type";
import { Pencil, Loader2, Search, Trash2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

const ROUTE = "/admin-dashboard/colors";

interface ColorTableProps {
  colors: TColorProps[];
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
}

const ColorTable = ({
  colors,
  currentPage,
  totalPages,
  total,
  limit,
}: ColorTableProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<TColorProps | null>(null);
    const [, startTransition] = useTransition();
    const [isNavigating, startNavTransition] = useTransition();

    const [searchTerm, setSearchTerm] = useState(
      searchParams.get("searchTerm") || "",
    );
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const hasTyped = useRef(false);

    useEffect(() => {
      if (!hasTyped.current) return;
      const params = new URLSearchParams(searchParams.toString());
      if (debouncedSearchTerm) params.set("searchTerm", debouncedSearchTerm);
      else params.delete("searchTerm");
      params.delete("page");
      startNavTransition(() => {
        router.push(
          `${ROUTE}${params.toString() ? `?${params.toString()}` : ""}`,
        );
      });
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedSearchTerm]);

    const startIndex = (currentPage - 1) * limit;

    // Used by the shared confirm dialog, which shows the toast for errors.
    const handleDelete = async (colorId: string) => {
      setDeletingId(colorId);
      const res = await deleteColor(colorId);
      if (res.error) {
        setDeletingId(null);
        return res;
      }
      startTransition(() => router.refresh());
      return res;
    };

    // Edit opens ColorFormDialog via ?edit=<id> (no server round trip).
    const rowActions = (item: TColorProps) => [
      {
        icon: Pencil,
        label: "Edit",
        color: "text-primary",
        onClick: () => openUrlModal({ edit: item.id }),
      },
      {
        icon: Trash2,
        label: "Delete",
        color: "text-destructive",
        onClick: () => setDeleteTarget(item),
      },
    ];

    return (
      <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        {/* Search */}
        <div className="p-4 border-b border-primary/20">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or code..."
              value={searchTerm}
              onChange={(e) => {
                hasTyped.current = true;
                setSearchTerm(e.target.value);
              }}
              className="w-full pl-10 pr-4 py-2 border border-primary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Data region (with search loading overlay) */}
        <div className="relative">
        {isNavigating && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}

        {/* Desktop Table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-primary/5">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground w-12">
                  #
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Color Code
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Color
                </th>
                <th className="w-20 px-6 py-4 text-center text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {colors.map((color, index) => {
                const isDeleting = deletingId === color.id;
                return (
                <tr
                  key={color.id}
                  className={`border-b border-border bg-card transition-colors last:border-b-0 hover:bg-muted/40 ${isDeleting ? "opacity-50" : ""}`}
                >
                  <td className="px-6 py-4 text-sm text-muted-foreground font-medium">
                    {startIndex + index + 1}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-foreground">
                    {color.name}
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-foreground">
                    {color.code}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div
                      className="h-10 w-10 rounded-lg border border-primary/20 shadow-sm"
                      style={{ backgroundColor: color.code }}
                      title={color.code}
                    />
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {isDeleting ? (
                      <div className="flex items-center gap-2 text-destructive">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="text-xs">Deleting...</span>
                      </div>
                    ) : (
                    <ActionMenu actions={rowActions(color)} />
                    )}
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards View */}
        <div className="sm:hidden">
          <div className="divide-y divide-primary/20">
            {colors.map((color) => {
              const isDeleting = deletingId === color.id;
              return (
              <div
                key={color.id}
                className={`p-4 space-y-3 hover:bg-primary/5 transition-colors ${
                  isDeleting ? "opacity-50" : ""
                }`}
              >
                <div className="flex gap-4 items-start">
                  <div
                    className="h-16 w-16 rounded-lg border border-primary/20 shrink-0"
                    style={{ backgroundColor: color.code }}
                    title={color.code}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">
                      {color.name}
                    </h3>
                    <span className="inline-flex rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary mt-2 font-mono">
                      {color.code}
                    </span>
                  </div>
                </div>
                {isDeleting ? (
                  <div className="flex items-center justify-center gap-2 pt-2 text-destructive">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">Deleting...</span>
                  </div>
                ) : (
                <div className="flex justify-end pt-1">
                  <ActionMenu actions={rowActions(color)} />
                </div>
                )}
              </div>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {colors.length === 0 && (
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
              No colors found
            </p>
            <p className="text-center text-muted-foreground text-sm mt-1">
              {searchTerm
                ? "Try a different search term"
                : "Get started by adding your first color"}
            </p>
          </div>
        )}

        </div>

        {/* Footer: rows per page + pagination */}
        {colors.length > 0 && (
          <div className="px-4 md:px-6 py-4 border-t border-primary/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <RowsPerPageSelect limit={limit} />
            <div className="[&>div]:pt-0 [&>div]:gap-2">
              <PaginationControl
                currentPage={currentPage}
                totalPages={totalPages}
                total={total}
                limit={limit}
              />
            </div>
          </div>
        )}

        <ConfirmDialog
          open={!!deleteTarget}
          onOpenChange={(open) => !open && setDeleteTarget(null)}
          title="Delete color"
          description={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={() => handleDelete(deleteTarget!.id)}
        />
      </div>
    );
};

export default ColorTable;