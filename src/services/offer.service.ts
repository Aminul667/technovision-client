import { TOffer, TAssignOffer, TUnassignOffer } from "@/schema";
import { cookies } from "next/headers";
import { env } from "@/env";

const API_URL = env.API_URL;

const createOffer = async (offerData: TOffer) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/offer`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(offerData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to create an offer",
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
      error: { message: "Error: Unable to create an offer" },
    };
  }
};

const assignOffer = async (offerId: string, assignData: TAssignOffer) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/offer/${offerId}/assign`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(assignData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to assign offer",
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
      error: { message: "Error: Unable to assign offer" },
    };
  }
};

// TODO: The offer is not a protected route in the backend, check if it shows error when the user is not logged in and handle it properly
const getOffers = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/offer`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["offers"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch offers" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const getOffer = async (offerId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/offer/${offerId}`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["offer"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch offer" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const unassignOffer = async (offerId: string, unassignData: TUnassignOffer) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/offer/${offerId}/unassign`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(unassignData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to unassign offer",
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
      error: { message: "Error: Unable to unassign offer" },
    };
  }
};

const updateOffer = async (offerId: string, offerData: TOffer) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/offer/${offerId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(offerData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update offer",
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
      error: { message: "Error: Unable to update offer" },
    };
  }
};

const deleteOffer = async (offerId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/offer/${offerId}`, {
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
          message: error?.message ?? "Failed to delete offer",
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
      error: { message: "Error: Unable to delete offer" },
    };
  }
};

export type TOfferStats = {
  activeOffers: number;
  inactiveOffers: number;
  discountedNow: number;
  startingLater: number;
  ended: number;
};

// Headline numbers for the admin offers page (always fresh).
const getOfferStats = async (): Promise<{
  data: TOfferStats | null;
  error: { message: string } | null;
}> => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${API_URL}/offer/stats`, {
      headers: { Cookie: cookieStore.toString() },
      cache: "no-store",
    });
    if (!res.ok) {
      return { data: null, error: { message: "Failed to fetch offer stats" } };
    }
    const json = await res.json();
    return { data: json?.data ?? null, error: null };
  } catch {
    return { data: null, error: { message: "Failed to fetch offer stats" } };
  }
};

export const offerService = {
  getOfferStats,
  createOffer,
  assignOffer,
  unassignOffer,
  getOffers,
  getOffer,
  updateOffer,
  deleteOffer,
};
