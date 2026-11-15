"use server";

import { wishlistService } from "@/services/wishlist.service";
import { revalidateTag } from "next/cache";

export const addToWishlist = async (productId: string) => {
  const res = await wishlistService.addToWishlist(productId);
  if (!res?.error) {
    revalidateTag("wishlist", "default");
  }
  return res;
};

export const removeFromWishlist = async (productId: string) => {
  const res = await wishlistService.removeFromWishlist(productId);
  if (!res?.error) {
    revalidateTag("wishlist", "default");
  }
  return res;
};

export const clearWishlist = async () => {
  const res = await wishlistService.clearWishlist();
  if (!res?.error) {
    revalidateTag("wishlist", "default");
  }
  return res;
};