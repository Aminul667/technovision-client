import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Control, FieldErrors, FieldValues, Path, PathValue, UseFormSetValue, useWatch } from "react-hook-form";

import { Plus, Trash2 } from "lucide-react";
import { useCallback, useState } from "react";

interface KeyValueEntry {
  key: string;
  value: string;
}

interface AppKeyValueFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  setValue: UseFormSetValue<T>;
  errors?: FieldErrors<T>;
  label?: string;
  keyPlaceholder?: string;
  valuePlaceholder?: string;
  containerClass?: string;
  inputClass?: string;
  labelClass?: string;
  addButtonText?: string;
}

const AppKeyValueField = <T extends FieldValues>({
  name,
  control,
  setValue,
  errors,
  label,
  keyPlaceholder = "Key",
  valuePlaceholder = "Value",
  containerClass,
  inputClass,
  labelClass,
  addButtonText = "Add Field",
}: AppKeyValueFieldProps<T>) => {
  const currentValue = useWatch({ control, name });

  const [entries, setEntries] = useState<KeyValueEntry[]>(() => {
    if (currentValue && typeof currentValue === "object" && !Array.isArray(currentValue)) {
      const existing = Object.entries(currentValue as Record<string, unknown>);
      return existing.length > 0
        ? existing.map(([key, value]) => ({ key, value: String(value ?? "") }))
        : [];
    }
    return [];
  });

  const syncToForm = useCallback(
    (updated: KeyValueEntry[]) => {
      const record: Record<string, string> = {};
      for (const entry of updated) {
        const trimmedKey = entry.key.trim();
        if (trimmedKey) {
          record[trimmedKey] = entry.value;
        }
      }
      const value = Object.keys(record).length > 0 ? record : undefined;
      setValue(name, value as PathValue<T, Path<T>>, { shouldDirty: true, shouldValidate: true });
    },
    [setValue, name]
  );

  const addEntry = () => {
    const updated = [...entries, { key: "", value: "" }];
    setEntries(updated);
  };

  const removeEntry = (index: number) => {
    const updated = entries.filter((_, i) => i !== index);
    setEntries(updated);
    syncToForm(updated);
  };

  const updateEntry = (index: number, field: "key" | "value", val: string) => {
    const updated = entries.map((entry, i) =>
      i === index ? { ...entry, [field]: val } : entry
    );
    setEntries(updated);
    syncToForm(updated);
  };

  const defaultInputClass =
    "flex w-full items-center self-stretch px-3 py-1.5 rounded-md border border-input bg-card";

  const fieldErrors = errors?.[name];
  const errorMessage =
    typeof fieldErrors?.message === "string" ? fieldErrors.message : undefined;

  return (
    <div className={containerClass}>
      {label && (
        <Label className={cn("mb-2", labelClass)}>{label}</Label>
      )}
      <div className="space-y-3">
        {entries.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <Input
              placeholder={keyPlaceholder}
              value={entry.key}
              onChange={(e) => updateEntry(index, "key", e.target.value)}
              className={inputClass || defaultInputClass}
            />
            <Input
              placeholder={valuePlaceholder}
              value={entry.value}
              onChange={(e) => updateEntry(index, "value", e.target.value)}
              className={inputClass || defaultInputClass}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => removeEntry(index)}
              className="shrink-0 text-destructive hover:text-destructive/80 hover:bg-destructive/5"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
      {errorMessage && (
        <p className="text-destructive text-sm mt-1">{errorMessage}</p>
      )}
      <Button
        type="button"
        variant="outline"
        onClick={addEntry}
        className="mt-3"
      >
        <Plus className="h-4 w-4 mr-2" />
        {addButtonText}
      </Button>
    </div>
  );
};

export default AppKeyValueField;