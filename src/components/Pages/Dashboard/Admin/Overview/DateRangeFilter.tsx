"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  endOfDay,
  format,
  startOfDay,
  startOfMonth,
  startOfYear,
  subDays,
} from "date-fns";
import type { DateRange } from "react-day-picker";
import { CalendarDays, ChevronDown, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Preset = {
  key: string;
  label: string;
  getRange: (now: Date) => { from: Date; to: Date };
};

const PRESETS: Preset[] = [
  {
    key: "today",
    label: "Today",
    getRange: (now) => ({ from: startOfDay(now), to: now }),
  },
  {
    key: "7d",
    label: "Last 7 days",
    getRange: (now) => ({ from: startOfDay(subDays(now, 6)), to: now }),
  },
  {
    key: "30d",
    label: "Last 30 days",
    getRange: (now) => ({ from: startOfDay(subDays(now, 29)), to: now }),
  },
  {
    key: "month",
    label: "This month",
    getRange: (now) => ({ from: startOfMonth(now), to: now }),
  },
  {
    key: "year",
    label: "This year",
    getRange: (now) => ({ from: startOfYear(now), to: now }),
  },
];

const DateRangeFilter = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");

  const activeFrom = fromParam ? new Date(fromParam) : undefined;
  const activeTo = toParam ? new Date(toParam) : undefined;
  const isActive = !!fromParam && !isNaN(activeFrom!.getTime());

  const [draft, setDraft] = useState<DateRange | undefined>(
    isActive ? { from: activeFrom, to: activeTo } : undefined,
  );

  const label = !isActive
    ? "All time"
    : `${format(activeFrom!, "d MMM yyyy")} – ${
        activeTo ? format(activeTo, "d MMM yyyy") : "Now"
      }`;

  const apply = (from?: Date, to?: Date) => {
    const params = new URLSearchParams(searchParams.toString());
    if (from) {
      params.set("from", from.toISOString());
      if (to) params.set("to", to.toISOString());
      else params.delete("to");
    } else {
      params.delete("from");
      params.delete("to");
    }
    const query = params.toString();
    setOpen(false);
    startTransition(() => {
      router.push(`${pathname}${query ? `?${query}` : ""}`, { scroll: false });
    });
  };

  const applyPreset = (preset: Preset) => {
    const { from, to } = preset.getRange(new Date());
    setDraft({ from, to });
    apply(from, to);
  };

  const applyCustom = () => {
    if (!draft?.from) return;
    apply(startOfDay(draft.from), draft.to ? endOfDay(draft.to) : new Date());
  };

  const clear = () => {
    setDraft(undefined);
    apply(undefined);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      {/* Global top progress bar while the period change loads */}
      {isPending && (
        <div className="fixed inset-x-0 top-0 z-[100] h-0.5 overflow-hidden bg-primary/10">
          <div className="h-full w-1/3 animate-[loadingbar_1s_ease-in-out_infinite] bg-primary" />
        </div>
      )}

      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex flex-col rounded-xl border border-border bg-card px-4 py-2 text-left shadow-sm transition-colors hover:bg-muted/50"
        >
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {isPending ? (
              <Loader2 className="size-3.5 animate-spin text-primary" />
            ) : (
              <CalendarDays className="size-3.5" />
            )}
            Period
          </span>
          <span className="flex min-h-7 items-center gap-1.5 text-base font-bold text-foreground">
            <span className="whitespace-nowrap">
              {isPending ? "Updating…" : label}
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto p-0">
        <div className="flex flex-col gap-2 border-b border-border p-3 sm:flex-row sm:flex-wrap">
          {PRESETS.map((preset) => (
            <button
              key={preset.key}
              type="button"
              onClick={() => applyPreset(preset)}
              className="rounded-lg border border-border px-3 py-1.5 text-left text-sm font-medium text-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <Calendar
          mode="range"
          numberOfMonths={2}
          selected={draft}
          onSelect={setDraft}
          autoFocus
          className="p-3"
        />

        <div className="flex items-center justify-between gap-2 border-t border-border p-3">
          <Button variant="ghost" size="sm" onClick={clear}>
            Clear
          </Button>
          <Button
            size="sm"
            onClick={applyCustom}
            disabled={!draft?.from}
            className="bg-primary hover:bg-primary/90"
          >
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DateRangeFilter;