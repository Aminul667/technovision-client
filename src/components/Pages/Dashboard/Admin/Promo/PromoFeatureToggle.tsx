"use client";

import { featurePromo } from "@/actions/promo.action";
import { Button } from "@/components/ui/button";
import { Loader2, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

const PromoFeatureToggle = ({
  promoId,
  isFeatured,
}: {
  promoId: string;
  isFeatured: boolean;
}) => {
  const router = useRouter();
  const [currentFeatured, setCurrentFeatured] = useState(isFeatured);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    if (isPending) return;

    const next = !currentFeatured;

    // Optimistically flip the UI so the change is visible instantly.
    setCurrentFeatured(next);

    startTransition(async () => {
      const res = await featurePromo(promoId, { isFeatured: next });

      if (res?.error) {
        // Revert on failure (e.g. both featured spots are already taken).
        setCurrentFeatured(!next);
        toast.error(res.error.message ?? "Failed to update featured status");
        return;
      }

      router.refresh();
    });
  };

  return (
    <Button
      onClick={handleToggle}
      disabled={isPending}
      aria-busy={isPending}
      className={`inline-flex items-center justify-center gap-1 w-28 h-6 rounded-full text-xs font-medium cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${
        currentFeatured
          ? "bg-warning/10 text-warning hover:bg-warning/20"
          : "bg-muted text-muted-foreground hover:bg-muted"
      }`}
    >
      {isPending ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <>
          <Star
            className={`size-3 ${currentFeatured ? "fill-warning text-warning" : ""}`}
          />
          {currentFeatured ? "Featured" : "Not featured"}
        </>
      )}
    </Button>
  );
};

export default PromoFeatureToggle;