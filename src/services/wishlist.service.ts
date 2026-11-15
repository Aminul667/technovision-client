import { TWishlist } from "@/types/wishlist.type";
import { cookies } from "next/headers";
import { env } from "@/env";

const API_URL = env.API_URL;

const getWishlist = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/wishlist`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["wishlist"] },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to fetch wishlist",
          status: res.status,
        },
      };
    }

    const { data }: { data: TWishlist } = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const getWishlistIds = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/wishlist/ids`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["wishlist"] },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to fetch wishlist ids",
          status: res.status,
        },
      };
    }

    const { data }: { data: string[] } = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const addToWishlist = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/wishlist`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify({ productId }),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to add item to wishlist",
          status: res.status,
        },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to add item to wishlist" },
    };
  }
};

const removeFromWishlist = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/wishlist/${productId}`, {
      method: "DELETE",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to remove item from wishlist",
          status: res.status,
        },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to remove item from wishlist" },
    };
  }
};

const clearWishlist = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/wishlist`, {
      method: "DELETE",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to clear wishlist",
          status: res.status,
        },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to clear wishlist" },
    };
  }
};

export const wishlistService = {
  getWishlist,
  getWishlistIds,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
};