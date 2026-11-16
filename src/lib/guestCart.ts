import { cookies } from "next/headers";

// Guest cart id: a random UUID in an httpOnly cookie on this (Next.js) domain.
// The cart API is called server-side, so the id is forwarded to the backend in
// the x-guest-cart-id header (see cart.service.ts). After login the backend
// merges the guest cart into the user's cart. Server-only — uses next/headers.
export const GUEST_CART_COOKIE = "tv_guest_cart";

// Matches the backend's guest cart lifetime (deleted after 30 idle days).
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const getGuestCartId = async () => {
  const value = (await cookies()).get(GUEST_CART_COOKIE)?.value;
  return value && UUID.test(value) ? value : null;
};

/**
 * Returns the guest id, creating the cookie if needed. Re-sets it each time so
 * the 30-day expiry slides with activity. Only callable from server actions
 * or route handlers (cookies can't be set while rendering).
 */
export const getOrCreateGuestCartId = async () => {
  const id = (await getGuestCartId()) ?? crypto.randomUUID();
  (await cookies()).set(GUEST_CART_COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
  return id;
};

export const clearGuestCartId = async () => {
  (await cookies()).delete(GUEST_CART_COOKIE);
};
