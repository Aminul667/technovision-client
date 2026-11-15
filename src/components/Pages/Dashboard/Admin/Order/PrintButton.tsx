"use client";

import { Printer } from "lucide-react";

const PrintButton = () => (
  <button
    type="button"
    onClick={() => window.print()}
    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:bg-muted/50 hover:border-border transition-colors cursor-pointer"
  >
    <Printer className="w-4 h-4" />
    Print
  </button>
);

export default PrintButton;