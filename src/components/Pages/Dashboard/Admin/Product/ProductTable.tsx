"use client";

import {
  softDeleteProduct,
  toggleBestSelling,
  toggleNewArrival,
} from "@/actions/product.action";
import ActionMenu from "@/components/Shared/UI/ActionMenu";
import OfferChip from "./OfferChip";
import ProductStatusToggle from "./ProductStatusToggle";
import ProductVariantsPanel from "./ProductVariantsPanel";
import ColorSearchSelect from "@/components/Shared/UI/ColorSearchSelect";
import ConfirmDialog from "@/components/Shared/UI/ConfirmDialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TCategoryProps,
  TColorProps,
  TProductProps,
} from "@/types/product.type";
import {
  ChevronDown,
  Eye,
  FilePlus,
  Filter,
  Pencil,
  RotateCcw,
  ScanEye,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { toast } from "sonner";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import useDebounce from "@/hooks/useDebounce";
import {
  CAPACITY_UNITS,
  SCREEN_SIZE_UNITS,
  sortByUnitValue,
} from "@/lib/unit-value";
import Link from "next/link";
import ProductCard from "./ProductCard";
import PaginationControl from "@/components/Shared/UI/PaginationControl";
import RowsPerPageSelect from "@/components/Shared/UI/RowsPerPageSelect";
import { adminTable } from "@/components/Shared/UI/adminTable";
import { useRouter } from "next/navigation";

const ROUTE = "/admin-dashboard/products";

// Backend query-param keys. Variant attributes use the nested `variants.*`
// notation; category is a product-level field.
const PARAM = {
  category: "categoryId",
  color: "variants.colorName",
  model: "variants.model",
  screenSize: "variants.screenSize",
  ram: "variants.ram",
  storage: "variants.storage",
} as const;

type TAttributeOptions = {
  rams: string[];
  storages: string[];
  screenSizes: string[];
};

interface ProductTableProps {
  products: TProductProps[];
  colors: TColorProps[];
  categories: TCategoryProps[];
  attributeOptions: TAttributeOptions;
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
}

const ProductTable = ({
  products,
  colors,
  categories,
  attributeOptions,
  currentPage,
  totalPages,
  total,
  limit,
}: ProductTableProps) => {
  const [deleteTarget, setDeleteTarget] = useState<TProductProps | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpanded = (productId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  };

  // Search
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("searchTerm") || "";
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const hasTyped = useRef(false);

  // Filters
  const [showFilters, setShowFilters] = useState(false);
  const [categoryId, setCategoryId] = useState(
    searchParams.get(PARAM.category) || "ALL",
  );
  const [color, setColor] = useState(searchParams.get(PARAM.color) || "ALL");
  const [model, setModel] = useState(searchParams.get(PARAM.model) || "");
  const [screenSize, setScreenSize] = useState(
    searchParams.get(PARAM.screenSize) || "ALL",
  );
  const [ram, setRam] = useState(searchParams.get(PARAM.ram) || "ALL");
  const [storage, setStorage] = useState(
    searchParams.get(PARAM.storage) || "ALL",
  );

  const router = useRouter();

  const pushParams = (params: URLSearchParams) => {
    const query = params.toString();
    router.push(`${ROUTE}${query ? `?${query}` : ""}`);
  };

  useEffect(() => {
    if (!hasTyped.current) return;

    const params = new URLSearchParams(searchParams.toString());

    if (debouncedSearchTerm) {
      params.set("searchTerm", debouncedSearchTerm);
    } else {
      params.delete("searchTerm");
    }

    params.delete("page");
    pushParams(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm]);

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    const setOrDelete = (key: string, val: string) => {
      if (val && val.trim() !== "" && val !== "ALL") params.set(key, val.trim());
      else params.delete(key);
    };

    setOrDelete(PARAM.category, categoryId);
    setOrDelete(PARAM.color, color);
    setOrDelete(PARAM.model, model);
    setOrDelete(PARAM.screenSize, screenSize);
    setOrDelete(PARAM.ram, ram);
    setOrDelete(PARAM.storage, storage);
    params.delete("page");

    pushParams(params);
  };

  const resetFilters = () => {
    setCategoryId("ALL");
    setColor("ALL");
    setModel("");
    setScreenSize("ALL");
    setRam("ALL");
    setStorage("ALL");
    setSearchTerm("");
    hasTyped.current = false;
    router.push(ROUTE);
  };

  const activeFilterCount = useMemo(() => {
    return Object.values(PARAM).filter((key) => searchParams.get(key)).length;
  }, [searchParams]);

  const handleFlagToggle = async (
    toggle: (productId: string) => Promise<{
      data: { message?: string } | null;
      error: { message: string } | null;
    }>,
    productId: string,
  ) => {
    const res = await toggle(productId);
    if (res?.error) {
      toast.error(res.error.message);
      return;
    }
    toast.success(res?.data?.message ?? "Product updated");
    router.refresh();
  };

  // Pagination
  const startIndex = (currentPage - 1) * limit;

  return (
    <>
      <div className={adminTable.card}>
        {/* Header with Search and Filters */}
        <div className={adminTable.toolbar}>
          <div className="space-y-4">
            <div className="flex flex-col gap-3 md:flex-row">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className={adminTable.searchIcon} />
                <input
                  type="text"
                  placeholder="Search by product title..."
                  value={searchTerm}
                  onChange={(e) => {
                    hasTyped.current = true;
                    setSearchTerm(e.target.value);
                  }}
                  className={adminTable.searchInput}
                />
              </div>

              <div className="flex gap-2">
                {/* Category quick filter */}
                <Select
                  value={categoryId}
                  onValueChange={(v) => {
                    setCategoryId(v);
                    const params = new URLSearchParams(searchParams.toString());
                    if (v && v !== "ALL") params.set(PARAM.category, v);
                    else params.delete(PARAM.category);
                    params.delete("page");
                    pushParams(params);
                  }}
                >
                  <SelectTrigger className="w-full data-[size=default]:h-11 md:w-56">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Categories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  type="button"
                  onClick={() => setShowFilters((prev) => !prev)}
                  className={adminTable.ghostButton}
                >
                  <Filter className="mr-1.5 size-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="ml-1 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary text-white text-xs font-semibold">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="grid grid-cols-1 gap-3 border-t border-border pt-3 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Category
                  </label>
                  <Select value={categoryId} onValueChange={setCategoryId}>
                    <SelectTrigger className="h-10 w-full">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Categories</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Colour
                  </label>
                  <ColorSearchSelect
                    colors={colors}
                    value={color === "ALL" ? "" : color}
                    onChange={(name) => setColor(name === "" ? "ALL" : name)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Model
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Apple M3 Max"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <AttributeFilterSelect
                  label="Screen Size"
                  allLabel="All Screen Sizes"
                  value={screenSize}
                  onChange={setScreenSize}
                  options={sortByUnitValue(
                    attributeOptions.screenSizes,
                    SCREEN_SIZE_UNITS,
                  )}
                />
                <AttributeFilterSelect
                  label="RAM"
                  allLabel="All RAM"
                  value={ram}
                  onChange={setRam}
                  options={sortByUnitValue(
                    attributeOptions.rams,
                    CAPACITY_UNITS,
                  )}
                />
                <AttributeFilterSelect
                  label="Storage"
                  allLabel="All Storage"
                  value={storage}
                  onChange={setStorage}
                  options={sortByUnitValue(
                    attributeOptions.storages,
                    CAPACITY_UNITS,
                  )}
                />

                <div className="sm:col-span-2 lg:col-span-4 flex flex-col sm:flex-row gap-2 sm:justify-end pt-2">
                  <Button
                    type="button"
                    onClick={resetFilters}
                    className="bg-card border border-border text-foreground hover:bg-muted/50 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 mr-1" />
                    Reset
                  </Button>
                  <Button
                    type="button"
                    onClick={applyFilters}
                    className="bg-primary hover:bg-primary/90 text-white cursor-pointer"
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Card View - Hidden on desktop */}
        <div className="md:hidden p-4">
          {products.length > 0 ? (
            products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                colors={colors}
                index={index}
                startIndex={startIndex}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-foreground font-medium mb-1">
                No products found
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
                <th className={adminTable.th}>
                  Display ID
                </th>
                <th className={adminTable.th}>
                  Thumbnail
                </th>
                <th className={adminTable.th}>
                  Product Title
                </th>
                <th className={adminTable.th}>
                  Category
                </th>
                <th className={adminTable.th}>
                  Brand
                </th>
                <th className={adminTable.th}>
                  Base Price
                </th>
                <th className={adminTable.th}>
                  Variants
                </th>
                <th className={adminTable.th}>
                  Status
                </th>
                <th className={`${adminTable.th} text-center`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((product, index) => (
                  <Fragment key={product.id}>
                  <tr className={adminTable.row}>
                    <td className={adminTable.tdMuted}>
                      {startIndex + index + 1}
                    </td>
                    <td className={`${adminTable.td} font-medium`}>
                      {product.displayId}
                    </td>
                    <td className={adminTable.td}>
                      <img
                        src={product.thumbnail || "/placeholder.svg"}
                        alt={product.title}
                        className="size-14 rounded-lg border border-border bg-muted object-cover"
                      />
                    </td>
                    <td className={`${adminTable.td} max-w-sm font-medium wrap-break-word whitespace-normal`}>
                      <Link
                        href={`/products/${product.slug}/${product.id}`}
                        className="hover:text-primary hover:underline transition-colors"
                      >
                        {product.title}
                      </Link>
                      {(product.isNewArrival || product.isBestSelling) && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {product.isNewArrival && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                              <Sparkles className="size-3" />
                              New Arrival
                            </span>
                          )}
                          {product.isBestSelling && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2.5 py-0.5 text-xs font-semibold text-warning">
                              <TrendingUp className="size-3" />
                              Best Selling
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                    <td className={adminTable.tdMuted}>
                      {product?.category?.name}
                    </td>
                    <td className={adminTable.tdMuted}>
                      <span className="inline-flex items-center gap-2">
                        {product?.brand?.image && (
                          <img
                            src={product.brand.image}
                            alt=""
                            className="size-5 rounded object-contain"
                          />
                        )}
                        {product?.brand?.name}
                      </span>
                    </td>
                    <td className={`${adminTable.td} font-semibold whitespace-nowrap`}>
                      {product.startingFromDiscountedPrice != null ? (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span>
                            £{product.startingFromDiscountedPrice.toFixed(2)}
                          </span>
                          <span className="text-xs text-muted-foreground line-through font-normal">
                            £{product.startingFromPrice.toFixed(2)}
                          </span>
                          <OfferChip product={product} />
                        </div>
                      ) : (
                        <span>£{product.startingFromPrice.toFixed(2)}</span>
                      )}
                    </td>
                    <td className={adminTable.td}>
                      <button
                        type="button"
                        onClick={() => toggleExpanded(product.id)}
                        aria-expanded={expandedIds.has(product.id)}
                        aria-label={`Toggle ${product.variantCount} variants`}
                        className={`${adminTable.chip} cursor-pointer`}
                      >
                        {product.variantCount}
                        <ChevronDown
                          className={`size-4 transition-transform ${
                            expandedIds.has(product.id) ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </td>
                    <td className={adminTable.td}>
                      <ProductStatusToggle
                        productId={product.id}
                        status={product.status}
                      />
                    </td>
                    <td className={`${adminTable.td} text-center`}>
                      <ActionMenu
                        actions={[
                          {
                            icon: ScanEye,
                            label: "View Product",
                            color: "text-success",
                            href: `/admin-dashboard/products/${product.id}`,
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
                            icon: Sparkles,
                            label: product.isNewArrival
                              ? "Remove New Arrival"
                              : "Mark as New Arrival",
                            color: product.isNewArrival
                              ? "text-muted-foreground"
                              : "text-primary",
                            onClick: () =>
                              handleFlagToggle(toggleNewArrival, product.id),
                          },
                          {
                            icon: TrendingUp,
                            label: product.isBestSelling
                              ? "Remove Best Selling"
                              : "Mark as Best Selling",
                            color: product.isBestSelling
                              ? "text-muted-foreground"
                              : "text-warning",
                            onClick: () =>
                              handleFlagToggle(toggleBestSelling, product.id),
                          },
                          {
                            icon: Pencil,
                            label: "Edit Product",
                            color: "text-pink-600",
                            href: `/admin-dashboard/products/${product.id}/edit`,
                          },
                          {
                            icon: Trash2,
                            label: "Delete Product",
                            color: "text-destructive",
                            onClick: () => setDeleteTarget(product),
                          },
                        ]}
                      />
                    </td>
                  </tr>
                  <tr className="bg-muted/50">
                    <td colSpan={10} className="border-0 p-0">
                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          expandedIds.has(product.id)
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-6 py-3">
                            <ProductVariantsPanel
                              productId={product.id}
                              variants={product.variants}
                              colors={colors}
                            />
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                  </Fragment>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Search className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-foreground font-medium mb-1">
                        No products found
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

        {/* Pagination & Limit */}
        {products.length > 0 && (
          <div className={adminTable.footer}>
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
      </div>
      {/* Empty State */}
      {products.length === 0 && (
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
            No products found
          </p>
          <p className="text-center text-muted-foreground text-sm mt-1">
            Get started by adding your first product
          </p>
        </div>
      )}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Delete Product"
        description={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={async () => {
          const res = await softDeleteProduct(deleteTarget!.id);
          if (!res?.error) {
            router.push("/admin-dashboard/products");
          }
          return res;
        }}
      />
    </>
  );
};

// Dropdown of the values that exist in the database, so the admin can't type
// a value the backend's exact-match filter would never find.
const AttributeFilterSelect = ({
  label,
  allLabel,
  value,
  onChange,
  options,
}: {
  label: string;
  allLabel: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) => {
  // Keep a value that came from the URL selectable even if it's no longer in
  // the list (e.g. a bookmarked link to a value that was since renamed).
  const allOptions =
    value !== "ALL" && !options.includes(value) ? [value, ...options] : options;

  return (
    <div>
      <label className="text-xs font-semibold text-muted-foreground mb-1 block">
        {label}
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-10 w-full">
          <SelectValue placeholder={allLabel} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">{allLabel}</SelectItem>
          {allOptions.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default ProductTable;
