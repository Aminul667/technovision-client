"use client";

import { useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { ArrowDownUp } from "lucide-react";
import { useProductsTransition } from "./ProductsTransition";

const SORT_OPTIONS = [
  { label: "Default", sortBy: "", sortOrder: "" },
  { label: "Price: Low to High", sortBy: "startingFromPrice", sortOrder: "asc" },
  { label: "Price: High to Low", sortBy: "startingFromPrice", sortOrder: "desc" },
] as const;

const ProductSortSelect = () => {
  const { navigate } = useProductsTransition();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const currentSort = searchParams.get("sortOrder") || "";
  const currentSortBy = searchParams.get("sortBy") || "";

  const activeIndex = SORT_OPTIONS.findIndex(
    (o) => o.sortBy === currentSortBy && o.sortOrder === currentSort,
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const option = SORT_OPTIONS[Number(e.target.value)];
      const params = new URLSearchParams(searchParams.toString());

      if (option.sortBy) {
        params.set("sortBy", option.sortBy);
        params.set("sortOrder", option.sortOrder);
      } else {
        params.delete("sortBy");
        params.delete("sortOrder");
      }

      navigate(`${pathname}?${params.toString()}`);
    },
    [searchParams, pathname, navigate],
  );

  return (
    <div className="flex items-center gap-1.5">
      <ArrowDownUp className="size-3.5 text-muted-foreground" />
      <select
        value={activeIndex === -1 ? 0 : activeIndex}
        onChange={handleChange}
        className="text-xs bg-transparent border border-border/60 rounded-md px-2 py-1.5 text-foreground cursor-pointer focus:outline-none focus:ring-1 focus:ring-ring"
      >
        {SORT_OPTIONS.map((option, i) => (
          <option key={i} value={i}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProductSortSelect;