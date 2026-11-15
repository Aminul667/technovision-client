"use client";

import { useSearchParams, usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import type { FilterOptions } from "@/services/meta.service";
import {
  CAPACITY_UNITS,
  SCREEN_SIZE_UNITS,
  sortByUnitValue,
} from "@/lib/unit-value";
import { useProductsTransition } from "./ProductsTransition";

interface FilterSection {
  title: string;
  paramKey: string;
  options: { label: string; value: string }[];
}

interface ProductFilterSidebarProps {
  filterOptions: FilterOptions;
}

function buildSections(filterOptions: FilterOptions): FilterSection[] {
  return [
    {
      title: "Category",
      paramKey: "category.name",
      options: filterOptions.categories.map((c) => ({
        label: c.name,
        value: c.name,
      })),
    },
    {
      title: "Brand",
      paramKey: "brand.name",
      options: filterOptions.brands.map((b) => ({
        label: b.name,
        value: b.name,
      })),
    },
    {
      title: "RAM",
      paramKey: "variants.ram",
      options: sortByUnitValue(filterOptions.rams, CAPACITY_UNITS).map(
        (r) => ({ label: r, value: r }),
      ),
    },
    {
      title: "Storage",
      paramKey: "variants.storage",
      options: sortByUnitValue(filterOptions.storages, CAPACITY_UNITS).map(
        (s) => ({ label: s, value: s }),
      ),
    },
    {
      title: "Processor",
      paramKey: "variants.processor",
      options: filterOptions.processors.map((p) => ({ label: p, value: p })),
    },
    {
      title: "Screen Size",
      paramKey: "variants.screenSize",
      options: sortByUnitValue(filterOptions.screenSizes, SCREEN_SIZE_UNITS).map(
        (s) => ({ label: s, value: s }),
      ),
    },
  ].filter((section) => section.options.length > 0);
}

const ProductFilterSidebar = ({ filterOptions }: ProductFilterSidebarProps) => {
  const { navigate } = useProductsTransition();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sections = buildSections(filterOptions);

  const getSelectedValues = useCallback(
    (key: string): string[] => {
      return searchParams.getAll(key);
    },
    [searchParams],
  );

  const toggleFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      const current = params.getAll(key);

      // Remove all existing entries for this key
      params.delete(key);

      if (current.includes(value)) {
        // Uncheck: re-add all except the toggled value
        current
          .filter((v) => v !== value)
          .forEach((v) => params.append(key, v));
      } else {
        // Check: re-add all + the new value
        current.forEach((v) => params.append(key, v));
        params.append(key, value);
      }

      navigate(`${pathname}?${params.toString()}`);
    },
    [searchParams, pathname, navigate],
  );

  const clearAll = useCallback(() => {
    navigate(pathname);
  }, [pathname, navigate]);

  const activeFilterCount = Array.from(searchParams.entries()).length;

  const { min: priceMin, max: priceMax } = filterOptions.priceRange;
  const hasPriceRange = priceMax > priceMin;

  const panel = (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Filters
          </h3>
          {activeFilterCount > 0 && (
            <span className="flex items-center justify-center size-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={clearAll}
            className="text-xs text-muted-foreground hover:text-destructive transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Price range */}
      {hasPriceRange && (
        <PriceRangeFilter
          min={priceMin}
          max={priceMax}
          searchParams={searchParams}
          pathname={pathname}
        />
      )}

      {/* Filter sections */}
      <div className="space-y-1">
        {sections.map((section) => (
          <FilterGroup
            key={section.paramKey}
            section={section}
            selectedValues={getSelectedValues(section.paramKey)}
            onToggle={(value) => toggleFilter(section.paramKey, value)}
          />
        ))}
      </div>
    </>
  );

  return (
    <>
      {/* Mobile trigger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted/50 transition-colors w-max"
      >
        <SlidersHorizontal className="size-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="flex items-center justify-center size-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-52 shrink-0">
        <div className="sticky top-24">{panel}</div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-xs overflow-y-auto bg-background p-4 shadow-xl">
            <div className="mb-2 flex justify-end">
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
                className="rounded-md p-1 text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>
            {panel}
          </div>
        </div>
      )}
    </>
  );
};

const FilterGroup = ({
  section,
  selectedValues,
  onToggle,
}: {
  section: FilterSection;
  selectedValues: string[];
  onToggle: (value: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const count = selectedValues.length;

  return (
    <div className="border-b border-border/50 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2.5 text-left group"
      >
        <span className="text-sm font-medium text-foreground flex items-center gap-2">
          {section.title}
          {count > 0 && (
            <span className="text-[10px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
              {count}
            </span>
          )}
        </span>
        <ChevronDown
          className={`size-3.5 text-muted-foreground transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? "max-h-60 pb-3" : "max-h-0"
        }`}
      >
        <div className="space-y-1.5">
          {section.options.map((option) => {
            const isChecked = selectedValues.includes(option.value);
            const id = `${section.paramKey}-${option.value}`;

            return (
              <div
                key={option.value}
                className={`flex items-center gap-2 px-1.5 py-1 rounded-md transition-colors ${
                  isChecked ? "bg-primary/5" : "hover:bg-muted/50"
                }`}
              >
                <Checkbox
                  id={id}
                  checked={isChecked}
                  onCheckedChange={() => onToggle(option.value)}
                  className="size-3.5"
                />
                <Label
                  htmlFor={id}
                  className="text-xs font-normal cursor-pointer text-muted-foreground hover:text-foreground transition-colors leading-none"
                >
                  {option.label}
                </Label>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const PriceRangeFilter = ({
  min,
  max,
  searchParams,
  pathname,
}: {
  min: number;
  max: number;
  searchParams: URLSearchParams;
  pathname: string;
}) => {
  const { navigate } = useProductsTransition();
  const [isOpen, setIsOpen] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const urlMin = Number(searchParams.get("minPrice")) || min;
  const urlMax = Number(searchParams.get("maxPrice")) || max;

  const [range, setRange] = useState([urlMin, urlMax]);

  // Sync from URL only when not dragging
  if (!isDragging && (range[0] !== urlMin || range[1] !== urlMax)) {
    setRange([urlMin, urlMax]);
  }

  const handleChange = useCallback((values: number[]) => {
    setIsDragging(true);
    setRange(values);
  }, []);

  const handleCommit = useCallback(
    (values: number[]) => {
      setIsDragging(false);
      const params = new URLSearchParams(searchParams.toString());

      if (values[0] > min) {
        params.set("minPrice", String(values[0]));
      } else {
        params.delete("minPrice");
      }

      if (values[1] < max) {
        params.set("maxPrice", String(values[1]));
      } else {
        params.delete("maxPrice");
      }

      navigate(`${pathname}?${params.toString()}`);
    },
    [searchParams, pathname, navigate, min, max],
  );

  return (
    <div className="border-b border-border/50 mb-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2.5 text-left"
      >
        <span className="text-sm font-medium text-foreground">Price</span>
        <ChevronDown
          className={`size-3.5 text-muted-foreground transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="pt-2 pb-4 px-1">
          <Slider
            min={min}
            max={max}
            step={1}
            value={range}
            onValueChange={handleChange}
            onValueCommit={handleCommit}
          />
          <div className="flex items-center justify-between mt-2">
            <span className="text-[11px] text-muted-foreground">
              £{range[0].toLocaleString()}
            </span>
            <span className="text-[11px] text-muted-foreground">
              £{range[1].toLocaleString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductFilterSidebar;
