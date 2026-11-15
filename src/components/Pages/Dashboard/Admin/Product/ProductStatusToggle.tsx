"use client";

import { toggleProductStatus } from "@/actions/product.action";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

const ProductStatusToggle = ({
  productId,
  status,
}: {
  productId: string;
  status: string;
}) => {
  const router = useRouter();
  const [currentStatus, setCurrentStatus] = useState(status);
  const [isPending, startTransition] = useTransition();

  const isActive = currentStatus === "ACTIVE";

  const handleToggle = () => {
    if (isPending) return;

    const previous = currentStatus;
    const next = isActive ? "INACTIVE" : "ACTIVE";

    // Optimistically flip the UI so the change is visible instantly.
    setCurrentStatus(next);

    startTransition(async () => {
      const res = await toggleProductStatus(productId);

      if (res?.error) {
        // Revert on failure.
        setCurrentStatus(previous);
        toast.error(res.error.message ?? "Failed to update product status");
        return;
      }

      // Reconcile with the server's authoritative value when provided,
      // then refresh so the rest of the page stays in sync.
      if (res?.data?.status) {
        setCurrentStatus(res.data.status);
      }
      router.refresh();
    });
  };

  const label =
    currentStatus.charAt(0).toUpperCase() +
    currentStatus.slice(1).toLowerCase();

  return (
    <Button
      onClick={handleToggle}
      disabled={isPending}
      aria-busy={isPending}
      title={isActive ? "Click to make inactive" : "Click to make active"}
      className={`inline-flex h-7 min-w-24 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-xs font-semibold shadow-none transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
        isActive
          ? "bg-success/10 text-success hover:bg-success/20"
          : "bg-muted text-muted-foreground hover:bg-muted-foreground/15"
      }`}
    >
      {isPending ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <>
          <span
            className={`size-1.5 rounded-full ${
              isActive ? "bg-success" : "bg-muted-foreground"
            }`}
          />
          {label}
        </>
      )}
    </Button>
  );
};

export default ProductStatusToggle;