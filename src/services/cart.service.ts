import { TCart } from "@/types/cart.type";
import { cookies } from "next/headers";
import { env } from "@/env";
import { getGuestCartId } from "@/lib/guestCart";

const API_URL = env.API_URL;

// Session cookie for logged-in users, plus the guest cart id when there is
// one. Logged-in requests that still carry a guest id make the backend merge
// the guest cart into the user's.
const cartHeaders = async (guestIdOverride?: string) => {
  const cookieStore = await cookies();
  const guestId = guestIdOverride ?? (await getGuestCartId());

  return {
    Cookie: cookieStore.toString(),
    ...(guestId && { "X-Guest-Cart-Id": guestId }),
  };
};

const getCart = async () => {
  try {
    const res = await fetch(`${API_URL}/cart`, {
      headers: await cartHeaders(),
      next: { tags: ["cart"] },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to fetch cart",
          status: res.status,
        },
      };
    }

    const { data }: { data: TCart } = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

// `guestId` is passed in by the add-to-cart action, which may have only just
// created the cookie in this same request.
const addCartItem = async (
  variantId: string,
  quantity: number = 1,
  guestId?: string,
) => {
  try {
    const res = await fetch(`${API_URL}/cart/items`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(await cartHeaders(guestId)),
      },
      body: JSON.stringify({ variantId, quantity }),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to add item to cart",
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
      error: { message: "Error: Unable to add item to cart" },
    };
  }
};

const updateCartItem = async (cartItemId: string, quantity: number) => {
  try {
    const res = await fetch(`${API_URL}/cart/items/${cartItemId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...(await cartHeaders()),
      },
      body: JSON.stringify({ quantity }),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update cart item",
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
      error: { message: "Error: Unable to update cart item" },
    };
  }
};

const removeCartItem = async (cartItemId: string) => {
  try {
    const res = await fetch(`${API_URL}/cart/items/${cartItemId}`, {
      method: "DELETE",
      headers: await cartHeaders(),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to remove cart item",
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
      error: { message: "Error: Unable to remove cart item" },
    };
  }
};

const clearCart = async () => {
  try {
    const res = await fetch(`${API_URL}/cart`, {
      method: "DELETE",
      headers: await cartHeaders(),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to clear cart",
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
      error: { message: "Error: Unable to clear cart" },
    };
  }
};

export const cartService = {
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearCart,
};
