import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type TPillTone =
  | "success"
  | "warning"
  | "destructive"
  | "primary"
  | "muted";

const TONE: Record<TPillTone, { pill: string; dot: string }> = {
  success: { pill: "bg-success/10 text-success", dot: "bg-success" },
  warning: { pill: "bg-warning/10 text-warning", dot: "bg-warning" },
  destructive: {
    pill: "bg-destructive/10 text-destructive",
    dot: "bg-destructive",
  },
  primary: { pill: "bg-primary/10 text-primary", dot: "bg-primary" },
  muted: { pill: "bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
};

/** Shared "● Active" style status badge for admin tables. */
const StatusPill = ({
  tone,
  children,
  className,
}: {
  tone: TPillTone;
  children: ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap",
      TONE[tone].pill,
      className,
    )}
  >
    <span className={cn("size-1.5 rounded-full", TONE[tone].dot)} />
    {children}
  </span>
);

export const pillToneClasses = TONE;
export default StatusPill;
