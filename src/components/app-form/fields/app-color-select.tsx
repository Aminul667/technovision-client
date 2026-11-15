"use client";

import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { useState } from "react";
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
  useWatch,
  UseFormSetValue,
} from "react-hook-form";

type ColorOption = {
  name: string;
  code: string;
};

type AppColorSelectProps<T extends FieldValues> = {
  control: Control<T>;
  setValue: UseFormSetValue<T>;
  codeName: Path<T>;
  nameName: Path<T>;
  errors?: FieldErrors<T>;
  colors: ColorOption[];
  label?: string;
  placeholder?: string;
  containerClass?: string;
  labelClass?: string;
  triggerClass?: string;
  contentClass?: string;
  itemClass?: string;
};

const AppColorSelect = <T extends FieldValues>({
  control,
  setValue,
  codeName,
  nameName,
  errors,
  colors,
  label = "Color",
  placeholder = "Select a variant color",
  containerClass = "space-y-2 w-full",
  labelClass,
  triggerClass = "w-full",
  contentClass,
  itemClass,
}: AppColorSelectProps<T>) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const selectedName = useWatch({ control, name: nameName }) as
    | string
    | undefined;

  const filtered = colors.filter((c) =>
    c.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setSearch("");
  };

  return (
    <Controller
      name={codeName}
      control={control}
      render={({ field }) => {
        const selectedCode = field.value ? String(field.value) : "";

        const handleSelect = (c: ColorOption) => {
          field.onChange(c.code);
          setValue(nameName, c.name as unknown as T[Path<T>], {
            shouldValidate: true,
            shouldDirty: true,
          });
          setOpen(false);
          setSearch("");
        };

        return (
          <div className={containerClass}>
            {label && (
              <Label htmlFor={codeName} className={labelClass}>
                {label}
              </Label>
            )}

            <Popover open={open} onOpenChange={handleOpenChange}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "flex h-10 items-center justify-between gap-2 rounded-md border border-input bg-card px-3 py-2 text-sm",
                    triggerClass,
                  )}
                >
                  {selectedCode ? (
                    <span className="inline-flex items-center gap-2 truncate">
                      <span
                        className="size-4 rounded-full border border-border shrink-0"
                        style={{ backgroundColor: selectedCode }}
                      />
                      <span className="truncate">
                        {selectedName || selectedCode}
                      </span>
                    </span>
                  ) : (
                    <span className="text-muted-foreground">{placeholder}</span>
                  )}
                  <ChevronsUpDown className="size-4 shrink-0 opacity-50" />
                </button>
              </PopoverTrigger>

              <PopoverContent
                align="start"
                className={cn(
                  "w-(--radix-popover-trigger-width) min-w-48 p-0",
                  contentClass,
                )}
              >
                {/* Search */}
                <div className="flex items-center gap-2 border-b border-border px-3">
                  <Search className="size-4 shrink-0 text-muted-foreground" />
                  <input
                    autoFocus
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search colors..."
                    className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>

                {/* List */}
                <div className="max-h-60 overflow-y-auto p-1">
                  {filtered.length === 0 ? (
                    <p className="py-6 text-center text-sm text-muted-foreground">
                      No colors found
                    </p>
                  ) : (
                    filtered.map((c, i) => {
                      const isSelected = c.code === selectedCode;
                      return (
                        <button
                          key={`${c.code}-${i}`}
                          type="button"
                          onClick={() => handleSelect(c)}
                          className={cn(
                            "flex w-full items-center justify-between gap-2 rounded-sm px-2 py-2 text-left text-sm hover:bg-muted",
                            isSelected && "bg-muted",
                            itemClass,
                          )}
                        >
                          <span className="inline-flex items-center gap-2 truncate">
                            <span
                              className="size-4 rounded-full border border-border shrink-0"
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

            {errors?.[codeName] && (
              <p className="text-destructive text-sm mt-1">
                {String(errors[codeName]?.message)}
              </p>
            )}
          </div>
        );
      }}
    />
  );
};

export default AppColorSelect;