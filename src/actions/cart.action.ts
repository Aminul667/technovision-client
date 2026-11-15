"use server";

import { cartService } from "@/services/cart.service";
import { revalidateTag } from "next/cache";

export const addCartItem = async (variantId: string, quantity: number = 1) => {
  const res = await cartService.addCartItem(variantId, quantity);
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

export const clearCart = async () => {
  const res = await cartService.clearCart();
  if (!res?.error) {
    revalidateTag("cart", "default");
  }
  return res;
};