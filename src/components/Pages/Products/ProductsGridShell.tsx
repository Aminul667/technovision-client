"use client";

import { Loader2 } from "lucide-react";
import { useProductsTransition } from "./ProductsTransition";

const ProductsGridShell = ({ children }: { children: React.ReactNode }) => {
  const { isPending } = useProductsTransition();

  return (
    <div className="relative">
      <div
        className={`transition-opacity duration-200 ${
          isPending ? "pointer-events-none opacity-50" : "opacity-100"
        }`}
        aria-busy={isPending}
      >
        {children}
      </div>

      {isPending && (
        <div className="absolute inset-0 z-10 flex items-start justify-center pt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-md">
            <Loader2 className="size-4 animate-spin text-primary" />
            Updating…
          </span>
        </div>
      )}
    </div>
  );
};

export default ProductsGridShell;