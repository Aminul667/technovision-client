import { ChevronRight } from "lucide-react";
import Link from "next/link";

/**
 * A table row's "View" action. Rows themselves aren't clickable: the real
 * links (this and the order number) are the only way in, so right-click /
 * Ctrl-click / middle-click "open in new tab" work, and text in the row can
 * be selected and copied freely.
 */
export const RowViewLink = ({
  href,
  label,
}: {
  href: string;
  /** Accessible name, e.g. "View order TV261111N21". */
  label?: string;
}) => (
  <Link
    href={href}
    aria-label={label}
    className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
  >
    View
    <ChevronRight className="size-3.5" />
  </Link>
);
