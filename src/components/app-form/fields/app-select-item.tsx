"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";
import { FormSelectProps } from "../app-form.types";
import { Controller, FieldValues } from "react-hook-form";

const AppSelectItem = <T extends FieldValues, TValue = string>({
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
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div className={containerClass}>
          {label && (
            <Label htmlFor={name} className={labelClass}>
              {label}
            </Label>
          )}
          <Select
            disabled={isDisabled}
            value={field.value !== undefined ? String(field.value) : ""}
            onValueChange={(val) => field.onChange(parseValue(val))}
          >
            <SelectTrigger className={triggerClass}>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent className={contentClass}>
              {options.map((item, index) => (
                <SelectItem
                  key={index}
                  value={String(item.value)}
                  className={itemClass}
                >
                  <span className="flex items-center gap-1.5">
                    {item.label}
                    {item.description && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span
                            role="img"
                            aria-label={`${item.label} description`}
                            // Keep the tooltip icon from selecting the item.
                            onPointerDown={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            className="inline-flex cursor-help text-muted-foreground hover:text-foreground"
                          >
                            <Info className="size-3.5" />
                          </span>
                        </TooltipTrigger>
                        <TooltipContent
                          side="right"
                          className="max-w-xs whitespace-pre-line"
                        >
                          {item.description}
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors?.[name] && (
            <p className="text-destructive text-sm mt-1">
              {String(errors[name]?.message)}
            </p>
          )}
        </div>
      )}
    />
  );
};

export default AppSelectItem;
