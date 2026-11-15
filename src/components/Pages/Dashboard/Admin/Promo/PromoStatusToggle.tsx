"use client";

import { changePromoStatus } from "@/actions/promo.action";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

const PromoStatusToggle = ({
  promoId,
  status,
}: {
  promoId: string;
  status: "ACTIVE" | "INACTIVE";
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
      const res = await changePromoStatus(promoId, { status: next });

      if (res?.error) {
        // Revert on failure.
        setCurrentStatus(previous);
        toast.error(res.error.message ?? "Failed to update promo status");
        return;
      }

      // Reconcile with the server's authoritative value when provided,
      // then refresh so the rest of the page stays in sync.
      if (res?.data?.data?.status) {
        setCurrentStatus(res.data.data.status);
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
      className={`inline-flex items-center justify-center w-20 h-6 rounded-full text-xs font-medium cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
        isActive
          ? "bg-success/10 text-success hover:bg-success/20"
          : "bg-destructive/10 text-destructive hover:bg-destructive/20"
      }`}
    >
      {isPending ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <>
          {isActive ? "●" : "○"} {label}
        </>
      )}
    </Button>
  );
};

export default PromoStatusToggle;