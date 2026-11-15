import { cn } from "@/lib/utils";
import { ArrowUp, Minus, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import InfoTooltip from "./InfoTooltip";

/** Colour family for the icon tile and corner wave — theme tokens only. */
export type TStatTone = "primary" | "success" | "warning" | "muted";

const TONE: Record<TStatTone, { tile: string; wave: string }> = {
  primary: { tile: "bg-primary/10 text-primary", wave: "text-primary/10" },
  success: { tile: "bg-success/10 text-success", wave: "text-success/10" },
  warning: { tile: "bg-warning/10 text-warning", wave: "text-warning/10" },
  muted: { tile: "bg-muted text-muted-foreground", wave: "text-muted" },
};

type StatCardProps = {
  label: string;
  value: ReactNode;
  icon: LucideIcon;
  tone?: TStatTone;
  /** Small line under the value. Keep it factual. */
  note?: ReactNode;
  /**
   * "up" shows a green arrow (something increased), "flat" a dash. Only pass
   * a trend that comes from real data.
   */
  trend?: "up" | "flat";
  /** Optional ⓘ tooltip explaining how the number is calculated. */
  info?: string;
};

/**
 * Headline number card used at the top of admin list pages. Purely
 * presentational — callers pass already-computed, accurate values.
 */
const StatCard = ({
  label,
  value,
  icon: Icon,
  tone = "primary",
  note,
  trend,
  info,
}: StatCardProps) => {
  const t = TONE[tone];
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm">
      {/* Decorative corner wave */}
      <svg
        aria-hidden
        viewBox="0 0 200 100"
        preserveAspectRatio="none"
        className={cn("pointer-events-none absolute right-0 bottom-0 h-16 w-40", t.wave)}
      >
        <path
          d="M0 100 C 60 100, 80 20, 200 10 L 200 100 Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative flex items-start gap-4">
        <div
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-xl",
            t.tile,
          )}
        >
          <Icon className="size-6" />
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
            {label}
            {info && (
              <InfoTooltip text={info} label={`How ${label} is calculated`} />
            )}
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {value}
          </p>
          {note && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
              {trend === "up" && (
                <ArrowUp className="size-3.5 shrink-0 text-success" />
              )}
              {trend === "flat" && <Minus className="size-3.5 shrink-0" />}
              <span>{note}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
