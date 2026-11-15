import { ChevronDown } from "lucide-react";

import type { FaqItem } from "@/constants/content/faq";
import { cn } from "@/lib/utils";

type FaqProps = {
  items: FaqItem[];
  className?: string;
};

// Reusable FAQ accordion. Native <details> so it stays a Server Component
// (no client JS). Used on the FAQ, Complaints and Payment Terms pages.
const Faq = ({ items, className }: FaqProps) => {
  return (
    <div className={cn("space-y-3", className)}>
      {items.map(({ q, a }) => (
        <details
          key={q}
          className="group rounded-xl border border-border bg-card shadow-sm transition-colors hover:border-primary/40"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-5 text-sm font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
            {q}
            <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
            {a}
          </p>
        </details>
      ))}
    </div>
  );
};

export default Faq;