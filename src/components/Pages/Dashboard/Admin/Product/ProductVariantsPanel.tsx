"use client";

import { updateVariantInline } from "@/actions/variant.action";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  productConditionOptions,
  type ProductConditionValue,
} from "@/constants/productCondition";
import { cn } from "@/lib/utils";
import { TColorProps, TProductVariantSummary } from "@/types/product.type";
import { Check, FilePlus, Layers, Loader2, Pencil } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

// Vivid condition dots so the colour reads clearly against white.
const CONDITION_DOT: Record<string, string> = {
  New: "bg-success",
  LikeNew: "bg-success",
  VeryGood: "bg-primary",
  Good: "bg-primary",
  Fair: "bg-warning",
  Stallone: "bg-primary",
};

// Map a stored condition value to its canonical option value, tolerating
// casing/whitespace differences from the backend so the dropdown matches.
const resolveCondition = (raw: string): string => {
  const key = String(raw ?? "").trim().toLowerCase();
  const match = productConditionOptions.find(
    (o) => o.value.toLowerCase() === key,
  );
  return match?.value ?? raw;
};

const VariantInlineRow = ({
  variant,
  productId,
  colors,
}: {
  variant: TProductVariantSummary;
  productId: string;
  colors: TColorProps[];
}) => {
  const router = useRouter();
  const initialCondition = resolveCondition(variant.condition);
  // Always offer the real stored value, even if it isn't a known option.
  const conditionOptions = productConditionOptions.some(
    (o) => o.value === initialCondition,
  )
    ? productConditionOptions
    : [
        { value: initialCondition, label: initialCondition },
        ...productConditionOptions,
      ];

  const [savedPrice, setSavedPrice] = useState(variant.price);
  const [savedStock, setSavedStock] = useState(variant.stock);
  const [savedColorCode, setSavedColorCode] = useState(variant.colorCode);
  const [savedCondition, setSavedCondition] = useState(initialCondition);
  const [price, setPrice] = useState(String(variant.price));
  const [stock, setStock] = useState(String(variant.stock));
  const [colorName, setColorName] = useState(variant.colorName);
  const [colorCode, setColorCode] = useState(variant.colorCode);
  const [condition, setCondition] = useState<string>(initialCondition);
  const [colorOpen, setColorOpen] = useState(false);
  const [isSaving, startSaving] = useTransition();

  const priceNum = Number(price);
  const stockNum = Number(stock);
  const isDirty =
    priceNum !== savedPrice ||
    stockNum !== savedStock ||
    colorCode !== savedColorCode ||
    condition !== savedCondition;

  const handleSave = () => {
    if (Number.isNaN(priceNum) || priceNum < 0) {
      toast.error("Enter a valid price");
      return;
    }
    if (!Number.isInteger(stockNum) || stockNum < 0) {
      toast.error("Enter a valid stock quantity");
      return;
    }

    const toastId = toast.loading("Saving...");
    startSaving(async () => {
      const res = await updateVariantInline(variant.id, {
        stock: stockNum,
        price: priceNum,
        colorName,
        colorCode,
        condition: condition as ProductConditionValue,
      });
      if (res.error) {
        toast.error(res.error.message ?? "Failed to update variant", {
          id: toastId,
        });
        return;
      }
      setSavedPrice(priceNum);
      setSavedStock(stockNum);
      setSavedColorCode(colorCode);
      setSavedCondition(condition);
      toast.success("Variant updated", { id: toastId });
      router.refresh();
    });
  };

  const stockTone =
    savedStock <= 0
      ? "bg-destructive/10 text-destructive"
      : savedStock <= 5
        ? "bg-warning/10 text-warning"
        : "bg-success/10 text-success";

  return (
    <div className="group flex flex-wrap items-center gap-x-10 gap-y-3 rounded-xl border border-border bg-card px-5 py-4 shadow-sm transition-colors hover:border-primary/20 hover:bg-primary/5">
      {/* Identity + inline color picker */}
      <div className="flex w-64 min-w-0 shrink items-center gap-3">
        <Popover open={colorOpen} onOpenChange={setColorOpen}>
          <PopoverTrigger asChild disabled={colors.length === 0}>
            <button
              type="button"
              aria-label="Change color"
              className="relative size-10 shrink-0 rounded-full border-2 border-white shadow ring-1 ring-border outline-none transition hover:ring-primary focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-default"
              style={{ backgroundColor: colorCode ?? "#f3f4f6" }}
            >
              {colors.length > 0 && (
                <span className="absolute -bottom-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-card shadow ring-1 ring-border">
                  <Pencil className="size-2.5 text-muted-foreground" />
                </span>
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 p-2.5">
            <p className="px-0.5 pb-2 text-xs font-medium text-muted-foreground">
              Select a color
            </p>
            <div className="grid grid-cols-6 gap-2">
              {colors.map((c) => {
                const selected = c.code === colorCode;
                return (
                  <button
                    key={c.id}
                    type="button"
                    title={c.name}
                    onClick={() => {
                      setColorCode(c.code);
                      setColorName(c.name);
                      setColorOpen(false);
                    }}
                    className={cn(
                      "size-7 rounded-full border border-border transition hover:scale-110",
                      selected &&
                        "ring-2 ring-primary ring-offset-1 ring-offset-white",
                    )}
                    style={{ backgroundColor: c.code }}
                  />
                );
              })}
            </div>
          </PopoverContent>
        </Popover>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate text-base font-semibold text-foreground">
              {variant.model}
              {colorName ? (
                <span className="font-normal text-muted-foreground"> · {colorName}</span>
              ) : null}
            </p>
            {!variant.isActive && (
              <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                Inactive
              </span>
            )}
          </div>
          <p
            className="mt-0.5 max-w-48 truncate font-mono text-xs text-muted-foreground"
            title={variant.sku}
          >
            {variant.sku || "—"}
          </p>
        </div>
      </div>

      {/* Condition */}
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "size-3 shrink-0 rounded-full ring-2 ring-white shadow",
            CONDITION_DOT[condition] ?? "bg-muted-foreground/60",
          )}
        />
        <Select
          value={condition}
          onValueChange={(v) => setCondition(v)}
          disabled={isSaving}
        >
          <SelectTrigger
            aria-label="Condition"
            className="h-9 w-36 border-border bg-card text-sm shadow-sm focus:ring-primary"
          >
            <SelectValue placeholder="Condition" />
          </SelectTrigger>
          <SelectContent className="bg-card">
            {conditionOptions.map((opt) => (
              <SelectItem
                key={opt.value}
                value={opt.value}
                className="hover:bg-primary/5"
              >
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Stock */}
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          disabled={isSaving}
          aria-label="Stock"
          className="w-20 rounded-md border border-border bg-card px-2.5 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-60"
        />
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
            stockTone,
          )}
        >
          {savedStock <= 0 ? "Out" : savedStock <= 5 ? "Low" : "OK"}
        </span>
      </div>

      {/* Price */}
      <div className="relative w-28">
        <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
          £
        </span>
        <input
          type="number"
          min={0}
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          disabled={isSaving}
          aria-label="Price"
          className="w-full rounded-md border border-border bg-card py-2 pl-6 pr-2.5 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-60"
        />
      </div>

      {/* Actions */}
      <div className="ml-auto flex items-center gap-2">
        <Button
          type="button"
          size="sm"
          onClick={handleSave}
          disabled={!isDirty || isSaving}
          className="h-8 bg-primary text-white shadow-sm hover:bg-primary/90 disabled:opacity-50"
        >
          {isSaving ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Check className="size-4" />
          )}
          Save
        </Button>
        <Button
          asChild
          type="button"
          variant="outline"
          size="sm"
          className="h-8 text-muted-foreground"
        >
          <Link
            href={`/admin-dashboard/products/${productId}/variants/${variant.id}/edit`}
          >
            <Pencil className="size-4" />
            Edit
          </Link>
        </Button>
      </div>
    </div>
  );
};

const ProductVariantsPanel = ({
  productId,
  variants,
  colors,
}: {
  productId: string;
  variants: TProductVariantSummary[];
  colors: TColorProps[];
}) => {
  if (!variants || variants.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-card py-8 text-sm text-muted-foreground">
        <Layers className="size-6 text-muted-foreground/60" />
        <p>No variants yet for this product.</p>
        <Button asChild size="sm" className="h-8 bg-primary hover:bg-primary/90">
          <Link href={`/admin-dashboard/products/${productId}/variants/new`}>
            <FilePlus className="size-4" />
            Add Variant
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border border-l-4 border-l-cyan-500 bg-card shadow-sm">
      <div className="flex flex-col gap-3 p-3">
        {variants.map((variant) => (
          <VariantInlineRow
            key={variant.id}
            variant={variant}
            productId={productId}
            colors={colors}
          />
        ))}
      </div>
      <div className="flex justify-end border-t border-border bg-linear-to-r from-primary/5 to-transparent px-4 py-2">
        <Button
          asChild
          size="sm"
          variant="outline"
          className="h-8 border-primary/20 text-primary hover:bg-primary/5"
        >
          <Link href={`/admin-dashboard/products/${productId}/variants/new`}>
            <FilePlus className="size-4" />
            Add Variant
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ProductVariantsPanel;