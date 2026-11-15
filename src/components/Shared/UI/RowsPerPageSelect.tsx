"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const DEFAULT_OPTIONS = [10, 20, 50, 100];

/**
 * "Rows per page" dropdown for admin tables. Writes ?limit= and resets
 * ?page= so the user isn't left on a page that no longer exists.
 */
const RowsPerPageSelect = ({
  limit,
  options = DEFAULT_OPTIONS,
}: {
  limit: number;
  options?: number[];
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Keep a non-standard limit from the URL selectable.
  const values = options.includes(limit)
    ? options
    : [...options, limit].sort((a, b) => a - b);

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground">Rows per page:</span>
      <Select
        value={String(limit)}
        onValueChange={(v) => {
          const params = new URLSearchParams(searchParams.toString());
          params.set("limit", v);
          params.delete("page");
          router.push(`${pathname}?${params.toString()}`);
        }}
      >
        <SelectTrigger className="h-9 w-20" aria-label="Rows per page">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {values.map((n) => (
            <SelectItem key={n} value={String(n)}>
              {n}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default RowsPerPageSelect;
