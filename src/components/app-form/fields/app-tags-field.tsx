import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useState, KeyboardEvent } from "react";
import {
  FieldValues,
  FieldErrors,
  Path,
  Control,
  Controller,
} from "react-hook-form";
import { X } from "lucide-react";

interface AppTagsFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  errors?: FieldErrors<T>;
  containerClass?: string;
  inputClass?: string;
  labelClass?: string;
}

const AppTagsField = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder = "Type and press Enter to add",
  errors,
  containerClass,
  inputClass,
  labelClass,
}: AppTagsFieldProps<T>) => {
  const [inputValue, setInputValue] = useState("");

  const defaultInputClass =
    "flex w-full items-center self-stretch px-3 py-1.5 rounded-md border border-input bg-card";

  const fieldErrors = errors?.[name];
  const errorMessage =
    typeof fieldErrors?.message === "string" ? fieldErrors.message : undefined;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const tags: string[] = field.value || [];

        const addTag = (tag: string) => {
          const trimmed = tag.trim();
          if (trimmed && !tags.includes(trimmed)) {
            field.onChange([...tags, trimmed]);
          }
          setInputValue("");
        };

        const removeTag = (index: number) => {
          field.onChange(tags.filter((_, i) => i !== index));
        };

        const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addTag(inputValue);
          } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
            removeTag(tags.length - 1);
          }
        };

        return (
          <div className={containerClass}>
            {label && (
              <Label className={cn("mb-2", labelClass)}>{label}</Label>
            )}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-muted text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(index)}
                      className="hover:text-destructive cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className={inputClass || defaultInputClass}
            />
            {errorMessage && (
              <p className="text-destructive text-sm mt-1">{errorMessage}</p>
            )}
          </div>
        );
      }}
    />
  );
};

export default AppTagsField;