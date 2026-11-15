import { env } from "@/env";
import { TColor } from "@/schema";
import { cookies } from "next/headers";

const API_URL = env.API_URL;

const createColor = async (brandData: TColor) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/color`, {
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
          message: error?.message ?? "Failed to create a color",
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
      error: { message: "Error: Unable to create color" },
    };
  }
};

const getColors = async (
  params?: Record<string, string | string[] | undefined>,
) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/color`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;

        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v !== "") url.searchParams.append(key, v);
          });
        } else {
          url.searchParams.append(key, value);
        }
      });
    }

    const res = await fetch(url.toString(), {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["colors"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch colors" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const deleteColor = async (categoryId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/color/${categoryId}`, {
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
          message: error?.message ?? "Failed to delete color",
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
      error: { message: "Error: Unable to delete color" },
    };
  }
};

const updateColor = async (colorId: string, colorData: TColor) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/color/${colorId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(colorData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update color",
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
      error: { message: "Error: Unable to update color" },
    };
  }
};

export const colorService = {
  createColor,
  getColors,
  updateColor,
  deleteColor,
};
