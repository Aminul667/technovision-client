import { env } from "@/env";
import { TBrand } from "@/schema";
import { cookies } from "next/headers";

const API_URL = env.API_URL;

const createBrand = async (brandData: TBrand) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/brand`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(brandData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to create a brand",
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
      error: { message: "Error: Unable to create brand" },
    };
  }
};

const getBrands = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/brand`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["brands"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch brands" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err) {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const deleteBrand = async (brandId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/brand/soft-delete/${brandId}`, {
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
          message: error?.message ?? "Failed to delete brand",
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
      error: { message: "Error: Unable to delete brand" },
    };
  }
};

const updateBrand = async (brandId: string, brandData: TBrand) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/brand/${brandId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(brandData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update brand",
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
      error: { message: "Error: Unable to update brand" },
    };
  }
};

const reorderBrands = async (orderedIds: string[]) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/brand/reorder`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify({ orderedIds }),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to reorder brands",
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
      error: { message: "Error: Unable to reorder brands" },
    };
  }
};

export const brandService = {
  createBrand,
  getBrands,
  deleteBrand,
  updateBrand,
  reorderBrands,
};
