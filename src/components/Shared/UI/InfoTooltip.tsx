"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";

/**
 * Small ⓘ icon with an explanatory tooltip.
 *
 * This is a client component on purpose: Radix's `asChild` trigger must own
 * the element it wraps. If a server component passes the <button> in, the
 * server and client render it differently and React reports a hydration
 * mismatch.
 */
const InfoTooltip = ({ text, label }: { text: string; label: string }) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button
        type="button"
        aria-label={label}
        className="inline-flex cursor-help text-muted-foreground hover:text-foreground"
      >
        <Info className="size-3.5" />
      </button>
    </TooltipTrigger>
    <TooltipContent className="max-w-xs">{text}</TooltipContent>
  </Tooltip>
);

export default InfoTooltip;
