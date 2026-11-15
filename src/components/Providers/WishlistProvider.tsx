"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { addToWishlist, removeFromWishlist } from "@/actions/wishlist.action";
import { toast } from "sonner";

// localStorage key holding product ids a logged-out user tried to wishlist.
// Flushed automatically once they have a session (works for email + OAuth logins).
export const PENDING_WISHLIST_KEY = "pendingWishlist";

export const readPendingWishlist = (): string[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PENDING_WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((id) => typeof id === "string")
      : [];
  } catch {
    return [];
  }
};

export const addPendingWishlist = (productId: string) => {
  if (typeof window === "undefined") return;
  const next = Array.from(new Set([...readPendingWishlist(), productId]));
  window.localStorage.setItem(PENDING_WISHLIST_KEY, JSON.stringify(next));
};

const clearPendingWishlist = () => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(PENDING_WISHLIST_KEY);
};

type TWishlistContext = {
  isLoggedIn: boolean;
  isWished: (productId: string) => boolean;
  isPending: (productId: string) => boolean;
  toggle: (productId: string) => void;
};

const WishlistContext = createContext<TWishlistContext | null>(null);

export const WishlistProvider = ({
  initialIds,
  isLoggedIn,
  children,
}: {
  initialIds: string[];
  isLoggedIn: boolean;
  children: React.ReactNode;
}) => {
  const router = useRouter();
  const [wished, setWished] = useState<Set<string>>(() => new Set(initialIds));
  const [pending, setPending] = useState<Set<string>>(() => new Set());
  // Guards against double-firing while a request for the same id is in flight.
  const inFlight = useRef<Set<string>>(new Set());
  // Ensures the post-login flush only runs once per mount.
  const flushed = useRef(false);

  const isWished = useCallback(
    (productId: string) => wished.has(productId),
    [wished]
  );

  const isPending = useCallback(
    (productId: string) => pending.has(productId),
    [pending]
  );

  const toggle = useCallback(
    (productId: string) => {
      if (inFlight.current.has(productId)) return;

      const wasWished = wished.has(productId);

      // Optimistically flip the heart so the UI responds instantly.
      setWished((prev) => {
        const next = new Set(prev);
        if (wasWished) next.delete(productId);
        else next.add(productId);
        return next;
      });

      inFlight.current.add(productId);
      setPending((prev) => new Set(prev).add(productId));

      void (async () => {
        const res = wasWished
          ? await removeFromWishlist(productId)
          : await addToWishlist(productId);

        inFlight.current.delete(productId);
        setPending((prev) => {
          const next = new Set(prev);
          next.delete(productId);
          return next;
        });

        if (res?.error) {
          // Roll back the optimistic change on failure.
          setWished((prev) => {
            const next = new Set(prev);
            if (wasWished) next.add(productId);
            else next.delete(productId);
            return next;
          });
          toast.error(res.error.message);
        }
      })();
    },
    [wished]
  );

  // Once the user has a session, flush any products they tried to wishlist
  // while logged out (stashed in localStorage before redirecting to login).
  useEffect(() => {
    if (!isLoggedIn || flushed.current) return;

    const queued = readPendingWishlist().filter((id) => !wished.has(id));
    clearPendingWishlist();
    flushed.current = true;

    if (queued.length === 0) return;

    void (async () => {
      const results = await Promise.all(queued.map((id) => addToWishlist(id)));
      const added = queued.filter((_, i) => !results[i]?.error);

      if (added.length === 0) return;

      // Reflect the saved items on the hearts.
      setWished((prev) => {
        const next = new Set(prev);
        added.forEach((id) => next.add(id));
        return next;
      });

      toast.success(
        added.length === 1
          ? "Added to your wishlist"
          : `Added ${added.length} items to your wishlist`
      );
      // Sync the navbar count and server-rendered state.
      router.refresh();
    })();
  }, [isLoggedIn, wished, router]);

  return (
    <WishlistContext.Provider value={{ isLoggedIn, isWished, isPending, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return ctx;
};