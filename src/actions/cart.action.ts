"use server";

import { cartService } from "@/services/cart.service";
import { revalidateTag } from "next/cache";
import { clearGuestCartId, getOrCreateGuestCartId } from "@/lib/guestCart";

export const addCartItem = async (variantId: string, quantity: number = 1) => {
  // Guests need an id before their first item. For logged-in users the id is
  // harmless — the backend uses their account cart (merging any guest items).
  const guestId = await getOrCreateGuestCartId();
  const res = await cartService.addCartItem(variantId, quantity, guestId);
  if (!res?.error) {
    revalidateTag("cart", "default");
  }
  return res;
};

export const updateCartItem = async (cartItemId: string, quantity: number) => {
  const res = await cartService.updateCartItem(cartItemId, quantity);
  if (!res?.error) {
    revalidateTag("cart", "default");
  }
  return res;
};

export const removeCartItem = async (cartItemId: string) => {
  const res = await cartService.removeCartItem(cartItemId);
  if (!res?.error) {
    revalidateTag("cart", "default");
  }
  return res;
};

// Called on logout: the next visitor on this browser starts a fresh guest
// cart instead of inheriting this one. The user's own cart stays on their
// account.
export const resetGuestCart = async () => {
  await clearGuestCartId();
  revalidateTag("cart", "default");
};

export const clearCart = async () => {
  const res = await cartService.clearCart();
  if (!res?.error) {
    revalidateTag("cart", "default");
  }
  return res;
};