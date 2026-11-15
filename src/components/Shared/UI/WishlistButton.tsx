"use client";

import { Heart } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  addPendingWishlist,
  useWishlist,
} from "@/components/Providers/WishlistProvider";

const WishlistButton = ({
  productId,
  className = "",
}: {
  productId: string;
  className?: string;
}) => {
  const { isLoggedIn, isWished, isPending, toggle } = useWishlist();
  const router = useRouter();
  const pathname = usePathname();
  const wished = isWished(productId);

  return (
    <button
      type="button"
      onClick={(e) => {
        // Card is wrapped in a Link, so keep the click from navigating.
        e.preventDefault();
        e.stopPropagation();

        if (!isLoggedIn) {
          // Stash the intent so it survives the login redirect (incl. Google
          // OAuth, which round-trips through an external page), then send the
          // user to login and bring them back where they were.
          addPendingWishlist(productId);
          toast.info("Log in to save items to your wishlist");
          // Only carry a redirect when it's somewhere other than the root,
          // so home-page clicks don't produce an ugly `?redirect=%2F`.
          const loginUrl =
            pathname && pathname !== "/"
              ? `/login?redirect=${encodeURIComponent(pathname)}`
              : "/login";
          router.push(loginUrl);
          return;
        }

        toggle(productId);
      }}
      disabled={isPending(productId)}
      aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={wished}
      className={`group/wish grid place-items-center rounded-full bg-card border border-border shadow-md ring-1 ring-black/5 transition-all duration-200 hover:scale-110 hover:border-destructive/20 hover:shadow-lg active:scale-95 disabled:opacity-60 disabled:hover:scale-100 ${className}`}
    >
      <Heart
        className={`size-4 transition-colors ${
          wished
            ? "fill-destructive text-destructive"
            : "text-muted-foreground group-hover/wish:text-destructive"
        }`}
      />
    </button>
  );
};

export default WishlistButton;