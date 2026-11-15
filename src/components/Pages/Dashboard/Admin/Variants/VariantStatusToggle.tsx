"use client";

import { toggleVariantStatus } from "@/actions/variant.action";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

const VariantStatusToggle = ({
  variantId,
  isActive: initialActive,
  className,
}: {
  variantId: string;
  isActive: boolean;
  className?: string;
}) => {
  const router = useRouter();
  const [isActive, setIsActive] = useState(initialActive);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    if (isPending) return;

    const previous = isActive;
    const next = !isActive;

    // Optimistically flip the UI so the change is visible instantly.
    setIsActive(next);

    startTransition(async () => {
      const res = await toggleVariantStatus(variantId, next);

      if (res?.error) {
        // Revert on failure.
        setIsActive(previous);
        toast.error(res.error.message ?? "Failed to update variant status");
        return;
      }

      // Reconcile with the server's authoritative value when provided,
      // then refresh so the rest of the page stays in sync.
      const serverActive = res?.data?.data?.isActive ?? res?.data?.isActive;
      if (typeof serverActive === "boolean") {
        setIsActive(serverActive);
      }
      router.refresh();
    });
  };

  return (
    <Button
      onClick={handleToggle}
      disabled={isPending}
      aria-busy={isPending}
      className={`inline-flex items-center justify-center gap-1 w-24 h-6 rounded-full text-xs font-medium cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
        isActive
          ? "bg-success/10 text-success hover:bg-success/20"
          : "bg-muted text-foreground hover:bg-muted"
      } ${className ?? ""}`}
    >
      {isPending ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <>
          {isActive ? "●" : "○"} {isActive ? "Active" : "Inactive"}
        </>
      )}
    </Button>
  );
};

export default VariantStatusToggle;