import { Info } from "lucide-react";

import { CONTACT_NOTICE } from "@/constants/contact";
import { cn } from "@/lib/utils";

// Notice that our contact channels only serve website enquiries and orders.
const ContactNotice = ({ className }: { className?: string }) => (
  <p
    className={cn(
      "flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-foreground",
      className
    )}
  >
    <Info className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
    <span>{CONTACT_NOTICE}</span>
  </p>
);

export default ContactNotice;
