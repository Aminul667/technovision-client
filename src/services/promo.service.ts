import {
  TPromoFeaturePayload,
  TPromoPayload,
  TPromoStatusPayload,
} from "@/schema";
import { cookies } from "next/headers";
import { env } from "@/env";

const API_URL = env.API_URL;

const createPromo = async (promoData: TPromoPayload) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/promo`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(promoData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to create a promo",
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
      error: { message: "Error: Unable to create a promo" },
    };
  }
};

const getPromos = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/promo`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["promos"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch promos" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const getFeaturedPromos = async () => {
  try {
    const res = await fetch(`${API_URL}/promo/featured`, {
      next: { tags: ["promos"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch featured promos" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const getPromo = async (promoId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/promo/${promoId}`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["promos"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch promo" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const updatePromo = async (promoId: string, promoData: TPromoPayload) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/promo/${promoId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(promoData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update promo",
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
      error: { message: "Error: Unable to update promo" },
    };
  }
};

const featurePromo = async (
  promoId: string,
  featureData: TPromoFeaturePayload,
) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/promo/${promoId}/feature`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(featureData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update featured slot",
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
      error: { message: "Error: Unable to update featured slot" },
    };
  }
};

const changePromoStatus = async (
  promoId: string,
  statusData: TPromoStatusPayload,
) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/promo/${promoId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(statusData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update promo status",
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
      error: { message: "Error: Unable to update promo status" },
    };
  }
};

const deletePromo = async (promoId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/promo/${promoId}`, {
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
          message: error?.message ?? "Failed to delete promo",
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
      error: { message: "Error: Unable to delete promo" },
    };
  }
};

export type TPromoStats = {
  total: number;
  live: number;
  liveFeatured: number;
  scheduled: number;
  ended: number;
  inactive: number;
};

// Headline numbers for the admin promos page (always fresh).
const getPromoStats = async (): Promise<{
  data: TPromoStats | null;
  error: { message: string } | null;
}> => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${API_URL}/promo/stats`, {
      headers: { Cookie: cookieStore.toString() },
      cache: "no-store",
    });
    if (!res.ok) {
      return { data: null, error: { message: "Failed to fetch promo stats" } };
    }
    const json = await res.json();
    return { data: json?.data ?? null, error: null };
  } catch {
    return { data: null, error: { message: "Failed to fetch promo stats" } };
  }
};

export const promoService = {
  getPromoStats,
  createPromo,
  getPromos,
  getPromo,
  getFeaturedPromos,
  updatePromo,
  featurePromo,
  changePromoStatus,
  deletePromo,
};
