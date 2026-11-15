"use client";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Control, Controller, FieldErrors, FieldValues, Path } from "react-hook-form";

type FormTextareaProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  rows?: number;
  isDisabled?: boolean;

  containerClass?: string;
  textareaClass?: string;
  labelClass?: string;

  errors?: FieldErrors<T>;
};

const ControlledTextarea = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  rows = 4,
  errors,
  containerClass = "space-y-2",
  textareaClass = "w-full",
  labelClass,
  isDisabled = false,
}: FormTextareaProps<T>) => {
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

          <Textarea
            id={name}
            placeholder={placeholder}
            rows={rows}
            disabled={isDisabled}
            className={textareaClass}
            value={field.value ?? ""}
            onChange={field.onChange}
            onBlur={field.onBlur}
            ref={field.ref}
          />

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

export default ControlledTextarea;
