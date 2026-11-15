/**
 * Shared class names for admin list tables so every page has the same look:
 * a rounded card, tinted header row, roomy rows and a quiet footer.
 * Theme tokens only (primary/muted/border/foreground).
 */
export const adminTable = {
  /** Outer card that holds the toolbar, table and footer. */
  card: "w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm",
  /** Search/filter row above the table. */
  toolbar: "border-b border-border p-4 md:p-5",
  /** Search input with a leading icon (pair with `searchIcon`). */
  searchInput:
    "h-11 w-full rounded-lg border border-border bg-card pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-transparent focus:outline-none focus:ring-2 focus:ring-ring md:text-base",
  searchIcon:
    "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground",
  table: "w-full",
  headRow: "border-b border-border bg-primary/5",
  th: "px-5 py-4 text-left text-sm font-semibold text-foreground whitespace-nowrap",
  row: "border-b border-border transition-colors last:border-b-0 hover:bg-muted/40",
  td: "px-5 py-5 text-sm text-foreground align-middle",
  tdMuted: "px-5 py-5 text-sm text-muted-foreground align-middle",
  footer:
    "flex flex-col gap-4 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-5",
  /** "2 ▾" style count chip (e.g. variants). */
  chip: "inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary transition-colors hover:bg-primary/20",
  /** Small outlined "Filters" style button. */
  ghostButton:
    "relative h-11 cursor-pointer border border-border bg-card px-4 text-foreground hover:bg-muted/50",
} as const;
