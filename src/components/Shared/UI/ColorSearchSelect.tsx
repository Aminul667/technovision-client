"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { useState } from "react";

type ColorOption = { id?: string; name: string; code: string };

// Standalone (non-form) searchable colour picker; mirrors the variant form's
// AppColorSelect UX. `value` is the selected colour name ("" = none).
const ColorSearchSelect = ({
  colors,
  value,
  onChange,
  placeholder = "Any Colour",
  triggerClass,
}: {
  colors: ColorOption[];
  value: string;
  onChange: (name: string) => void;
  placeholder?: string;
  triggerClass?: string;
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const selected = colors.find((c) => c.name === value);
  const filtered = colors.filter((c) =>
    c.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setSearch("");
  };

  const pick = (name: string) => {
    onChange(name);
    setOpen(false);
    setSearch("");
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex h-10 w-full items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary",
            triggerClass,
          )}
        >
          {selected ? (
            <span className="inline-flex items-center gap-2 truncate">
              <span
                className="size-4 shrink-0 rounded-full border border-border"
                style={{ backgroundColor: selected.code }}
              />
              <span className="truncate">{selected.name}</span>
            </span>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <ChevronsUpDown className="size-4 shrink-0 opacity-50" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-52 p-0"
      >
        {/* Search */}
        <div className="flex items-center gap-2 border-b border-border px-3">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search colours..."
            className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>

        {/* List */}
        <div className="max-h-60 overflow-y-auto p-1">
          <button
            type="button"
            onClick={() => pick("")}
            className={cn(
              "flex w-full items-center justify-between gap-2 rounded-sm px-2 py-2 text-left text-sm hover:bg-muted",
              !value && "bg-muted",
            )}
          >
            <span className="text-muted-foreground">{placeholder}</span>
            {!value && <Check className="size-4 shrink-0 text-primary" />}
          </button>

          {filtered.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No colours found
            </p>
          ) : (
            filtered.map((c, i) => {
              const isSelected = c.name === value;
              return (
                <button
                  key={`${c.code}-${i}`}
                  type="button"
                  onClick={() => pick(c.name)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-sm px-2 py-2 text-left text-sm hover:bg-muted",
                    isSelected && "bg-muted",
                  )}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <span
                      className="size-4 shrink-0 rounded-full border border-border"
                      style={{ backgroundColor: c.code }}
                    />
                    <span className="truncate">{c.name}</span>
                  </span>
                  {isSelected && (
                    <Check className="size-4 shrink-0 text-primary" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ColorSearchSelect;