"use client"

import { deleteCategory, reorderCategories } from "@/actions/category.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { openUrlModal } from "@/lib/urlModal";
import { TCategoryProps } from "@/types/product.type";
import {
  ChevronDown,
  ChevronUp,
  GripVertical,
  Loader2,
  Pencil,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";

// Add/edit happen in CategoryFormDialog (opened via ?create=1 / ?edit=<id>).
const CategoryTable = ({ categories }: { categories: TCategoryProps[] }) => {
  const router = useRouter();
  const [deleteTarget, setDeleteTarget] = useState<TCategoryProps | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const [items, setItems] = useState<TCategoryProps[]>(categories);
  const [hasOrderChanged, setHasOrderChanged] = useState(false);
  const [isSavingOrder, setIsSavingOrder] = useState(false);
  const dragIndexRef = useRef<number | null>(null);

  // A fresh list from the server (after save, delete or router.refresh())
  // replaces the local reorderable copy. Done during render, not in an effect,
  // so the table never paints the stale list first.
  const [prevCategories, setPrevCategories] = useState<TCategoryProps[]>(categories);
  if (categories !== prevCategories) {
    setPrevCategories(categories);
    setItems(categories);
  }

  const saveOrder = async () => {
    setIsSavingOrder(true);
    const res = await reorderCategories(items.map((category) => category.id));
    setIsSavingOrder(false);

    if (res.error) {
      toast.error(res.error.message);
      return;
    }

    setHasOrderChanged(false);
    toast.success("Category order updated");
    startTransition(() => router.refresh());
  };

  const resetOrder = () => {
    setItems(categories);
    setHasOrderChanged(false);
  };

  const handleDragStart = (index: number) => {
    dragIndexRef.current = index;
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    const from = dragIndexRef.current;
    if (from === null || from === index) return;

    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(index, 0, moved);
      return next;
    });
    dragIndexRef.current = index;
    setHasOrderChanged(true);
  };

  const handleDragEnd = () => {
    dragIndexRef.current = null;
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;

    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    setHasOrderChanged(true);
  };

  // Used by the shared confirm dialog, which shows the toast for errors.
  const handleDelete = async (categoryId: string) => {
    setDeletingId(categoryId);
    const res = await deleteCategory(categoryId);
    if (res.error) {
      setDeletingId(null);
      return res;
    }
    startTransition(() => router.refresh());
    return res;
  };

  const rowActions = (category: TCategoryProps) => [
    {
      icon: Pencil,
      label: "Edit",
      color: "text-primary",
      onClick: () => openUrlModal({ edit: category.id }),
    },
    {
      icon: Trash2,
      label: "Delete",
      color: "text-destructive",
      onClick: () => setDeleteTarget(category),
    },
  ];

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      {/* Unsaved Order Bar */}
      {hasOrderChanged && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/20 bg-primary/5 px-4 py-2">
          <span className="text-sm font-medium text-primary">
            Order changed, don&apos;t forget to save
          </span>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={resetOrder}
              disabled={isSavingOrder}
              className="text-primary hover:bg-primary/10"
            >
              Reset
            </Button>
            <Button
              size="sm"
              onClick={saveOrder}
              disabled={isSavingOrder}
              className="bg-primary font-semibold cursor-pointer disabled:opacity-70"
            >
              {isSavingOrder ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </span>
              ) : (
                "Save order"
              )}
            </Button>
          </div>
        </div>
      )}

      {/* Desktop Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-primary/5">
              <th className="w-10 px-3 py-4">
                <span className="sr-only">Reorder</span>
              </th>
              <th className="w-12 px-3 py-4 text-left text-sm font-semibold text-foreground">
                #
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                Category Type
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Image</th>
              <th className="w-20 px-6 py-4 text-center text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((category, index) => {
              const isDeleting = deletingId === category.id;
              return (
              <tr
                key={category.id}
                draggable={!isSavingOrder}
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`border-b border-border bg-card transition-colors last:border-b-0 hover:bg-muted/40 ${isDeleting ? "opacity-50" : ""}`}
              >
                <td className="px-3 py-4">
                  {isSavingOrder ? (
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  ) : (
                    <GripVertical className="h-4 w-4 cursor-grab text-primary" />
                  )}
                </td>
                <td className="px-3 py-4 text-sm font-medium text-muted-foreground">
                  {index + 1}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-foreground">{category.name}</td>
                <td className="px-6 py-4 text-sm text-foreground">
                  <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {category.categoryType}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    draggable={false}
                    className="h-10 w-10 rounded-lg object-cover border border-primary/20"
                  />
                </td>
                <td className="px-6 py-4 text-sm">
                  {isDeleting ? (
                    <div className="flex items-center gap-2 text-destructive">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-xs">Deleting...</span>
                    </div>
                  ) : (
                    <ActionMenu actions={rowActions(category)} />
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
          {items.map((product, index) => {
            const isDeleting = deletingId === product.id;
            return (
            <div
              key={product.id}
              className={`p-4 space-y-3 hover:bg-primary/5 transition-colors ${
                isDeleting ? "opacity-50" : ""
              }`}
            >
              <div className="flex gap-4 items-start">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-16 w-16 rounded-lg object-cover border border-primary/20 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="inline-flex rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                      #{index + 1}
                    </span>
                    <span className="inline-flex rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                      {product.categoryType}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => moveItem(index, -1)}
                    disabled={index === 0 || isSavingOrder}
                    className="h-7 px-2 text-primary hover:bg-primary/10 hover:text-primary"
                  >
                    <ChevronUp className="h-4 w-4" />
                    <span className="sr-only">Move {product.name} up</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => moveItem(index, 1)}
                    disabled={index === items.length - 1 || isSavingOrder}
                    className="h-7 px-2 text-primary hover:bg-primary/10 hover:text-primary"
                  >
                    <ChevronDown className="h-4 w-4" />
                    <span className="sr-only">Move {product.name} down</span>
                  </Button>
                </div>
              </div>
              {isDeleting ? (
                <div className="flex items-center justify-center gap-2 pt-2 text-destructive">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Deleting...</span>
                </div>
              ) : (
                <div className="flex justify-end pt-1">
                  <ActionMenu actions={rowActions(product)} />
                </div>
              )}
            </div>
            );
          })}
        </div>
      </div>

      {/* Empty State */}
      {items.length === 0 && (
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
          <p className="text-center text-muted-foreground font-medium">No categories found</p>
          <p className="text-center text-muted-foreground text-sm mt-1">
            Get started by adding your first product
          </p>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete category"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={() => handleDelete(deleteTarget!.id)}
      />
    </div>
  );
};

export default CategoryTable;