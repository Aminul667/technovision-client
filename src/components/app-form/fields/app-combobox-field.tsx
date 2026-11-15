"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { useState } from "react";
import { Controller, FieldValues } from "react-hook-form";
import { FormSelectProps } from "../app-form.types";

const AppComboboxField = <T extends FieldValues, TValue = string>({
  name,
  control,
  label,
  placeholder = "Select an option",
  options,
  errors,
  parseValue = (val) => val as unknown as TValue,
  containerClass = "space-y-2",
  triggerClass = "w-full",
  labelClass,
  contentClass,
  itemClass,
  isDisabled = false,
}: FormSelectProps<T, TValue>) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = options.filter((item) =>
    item.label.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selected = options.find(
          (item) => String(item.value) === String(field.value ?? "")
        );

        return (
          <div className={containerClass}>
            {label && (
              <Label htmlFor={name} className={labelClass}>
                {label}
              </Label>
            )}
            <Popover
              open={open}
              onOpenChange={(next) => {
                setOpen(next);
                if (!next) setSearch("");
              }}
            >
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  disabled={isDisabled}
                  className={cn(
                    "justify-between font-normal",
                    !selected && "text-muted-foreground",
                    triggerClass
                  )}
                >
                  <span className="truncate">
                    {selected ? selected.label : placeholder}
                  </span>
                  <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                className={cn(
                  "w-(--radix-popover-trigger-width) p-0",
                  contentClass
                )}
              >
                <div className="flex items-center gap-2 border-b border-border px-3 py-2">
                  <Search className="h-4 w-4 shrink-0 opacity-50" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search..."
                    autoFocus
                    className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <div className="max-h-60 overflow-y-auto p-1">
                  {filtered.length === 0 ? (
                    <p className="py-4 text-center text-sm text-muted-foreground">
                      No results found
                    </p>
                  ) : (
                    filtered.map((item) => {
                      const isSelected =
                        String(item.value) === String(field.value ?? "");
                      return (
                        <button
                          key={String(item.value)}
                          type="button"
                          onClick={() => {
                            field.onChange(parseValue(String(item.value)));
                            setOpen(false);
                            setSearch("");
                          }}
                          className={cn(
                            "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-accent",
                            itemClass
                          )}
                        >
                          <Check
                            className={cn(
                              "h-4 w-4 shrink-0",
                              isSelected ? "opacity-100" : "opacity-0"
                            )}
                          />
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })
                  )}
                </div>
              </PopoverContent>
            </Popover>
            {errors?.[name] && (
              <p className="text-destructive text-sm mt-1">
                {String(errors[name]?.message)}
              </p>
            )}
          </div>
        );
      }}
    />
  );
};

export default AppComboboxField;