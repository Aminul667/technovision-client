import { env } from "@/env";
import { TVariant } from "@/schema";
import { cookies } from "next/headers";

const API_URL = env.API_URL;

const createVariant = async (productData: TVariant) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/variant`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(productData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to create a product",
          status: res.status,
        },
      };
    }

    const data = await res.json();
    return { data: data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to create a product" },
    };
  }
};

// Public: returns active variants only (isActive: true).
const getVariantsByProduct = async (productId: string) => {
  try {
    const res = await fetch(`${API_URL}/variant/${productId}/product`, {
      next: { tags: ["variants"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch variants" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err) {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

// Admin: returns all non-deleted variants (active + inactive). Requires auth.
const getVariantsByProductForAdmin = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/variant/admin/${productId}/product`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["variants"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch variants" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err) {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const updateVariant = async (variantId: string, productData: TVariant) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/variant/${variantId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(productData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      console.log(error);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update variant",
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
      error: { message: "Error: Unable to update variant" },
    };
  }
};

const getVariantById = async (variantId: string) => {
  try {
    const res = await fetch(`${API_URL}/variant/${variantId}`, {
      next: { tags: ["variant"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch variant" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err) {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const softDeleteVariant = async (variantId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/variant/${variantId}/soft`, {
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
          message: error?.message ?? "Failed to delete variant",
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
      error: { message: "Error: Unable to delete variant" },
    };
  }
};

const deleteVariant = async (variantId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/variant/${variantId}`, {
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
          message: error?.message ?? "Failed to delete variant",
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
      error: { message: "Error: Unable to delete variant" },
    };
  }
};

const toggleVariantStatus = async (
  variantId: string,
  activeStatus: boolean,
) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/variant/${variantId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify({ activeStatus }),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update variant status",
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
      error: { message: "Error: Unable to update variant status" },
    };
  }
};

export const variantService = {
  createVariant,
  updateVariant,
  softDeleteVariant,
  deleteVariant,
  getVariantsByProduct,
  getVariantsByProductForAdmin,
  getVariantById,
  toggleVariantStatus,
};
