"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  formatUnitValue,
  normalizeAmount,
  parseUnitValue,
  TUnitDef,
} from "@/lib/unit-value";
import { useState } from "react";
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";

interface AppUnitFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  /** Allowed units, e.g. CAPACITY_UNITS or SCREEN_SIZE_UNITS. */
  units: readonly TUnitDef[];
  /** Unit pre-selected while the field is empty (defaults to the first). */
  defaultUnit?: string;
  label?: string;
  placeholder?: string;
  errors?: FieldErrors<T>;
  containerClass?: string;
  labelClass?: string;
  inputClass?: string;
  triggerClass?: string;
  isDisabled?: boolean;
}

/**
 * A number box plus unit picker bound to a single string form field. It reads
 * and writes the canonical "<amount> <unit>" string, so the form schema and the
 * backend payload stay exactly as before. With one unit, the picker becomes a
 * fixed label.
 */
const AppUnitField = <T extends FieldValues>({
  name,
  control,
  units,
  defaultUnit,
  label,
  placeholder = "Amount",
  errors,
  containerClass = "space-y-2",
  labelClass,
  inputClass,
  triggerClass,
  isDisabled = false,
}: AppUnitFieldProps<T>) => {
  // Remembers the chosen unit while the amount box is empty.
  const [pendingUnit, setPendingUnit] = useState<TUnitDef>(
    units.find((u) => u.value === defaultUnit) ?? units[0],
  );

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const parsed = parseUnitValue(field.value, units);
        const rawValue =
          typeof field.value === "string" ? field.value.trim() : "";
        // An older free-text value (e.g. "512GB SSD") that doesn't fit.
        const legacyValue = !parsed && rawValue ? rawValue : null;

        const amount = parsed?.amount ?? "";
        const unit = parsed?.unit ?? pendingUnit;

        const handleAmountChange = (next: string) => {
          // Digits and a single decimal point only.
          const cleaned = next
            .replace(/[^\d.]/g, "")
            .replace(/(\..*)\./g, "$1");
          field.onChange(formatUnitValue(cleaned, unit));
        };

        const handleUnitChange = (next: string) => {
          const nextUnit = units.find((u) => u.value === next);
          if (!nextUnit) return;
          setPendingUnit(nextUnit);
          if (amount) field.onChange(formatUnitValue(amount, nextUnit));
        };

        const handleBlur = () => {
          const tidy = normalizeAmount(amount);
          if (tidy !== amount) field.onChange(formatUnitValue(tidy, unit));
          field.onBlur();
        };

        return (
          <div className={containerClass}>
            {label && (
              <Label htmlFor={name} className={cn("mb-2", labelClass)}>
                {label}
              </Label>
            )}
            <div className="flex gap-2">
              <Input
                id={name}
                ref={field.ref}
                type="text"
                inputMode="decimal"
                placeholder={placeholder}
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                onBlur={handleBlur}
                disabled={isDisabled}
                className={cn("flex-1", inputClass)}
              />
              {units.length > 1 ? (
                <Select
                  value={unit.value}
                  onValueChange={handleUnitChange}
                  disabled={isDisabled}
                >
                  <SelectTrigger
                    aria-label={`${label ?? name} unit`}
                    className={cn("w-24 shrink-0", triggerClass)}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-input">
                    {units.map((u) => (
                      <SelectItem
                        key={u.value}
                        value={u.value}
                        className="hover:bg-accent"
                      >
                        {u.value}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <span className="inline-flex w-24 shrink-0 items-center justify-center rounded-md border border-input bg-muted/50 px-3 text-sm text-muted-foreground">
                  {unit.value}
                </span>
              )}
            </div>
            {legacyValue && (
              <p className="text-muted-foreground text-xs">
                Current value &ldquo;{legacyValue}&rdquo; isn&apos;t in the
                standard format. Enter an amount to replace it.
              </p>
            )}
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

export default AppUnitField;
