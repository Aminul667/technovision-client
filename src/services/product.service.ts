import { TProduct } from "@/schema";
import { cookies } from "next/headers";
import { env } from "@/env";

const API_URL = env.API_URL;

const createProduct = async (productData: TProduct) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product`, {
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

const getProducts = async (
  params?: Record<string, string | string[] | undefined>,
) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/product`);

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
      next: { tags: ["products"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch products" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const getProductsForAdmin = async (
  params?: Record<string, string | string[] | undefined>,
) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/product/admin`);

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
      next: { tags: ["products"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch products" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const getProductByIdForAdmin = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product/admin/${productId}`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["product"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch product" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const updateProduct = async (productId: string, productData: TProduct) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product/${productId}`, {
      method: "PUT",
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
          message: error?.message ?? "Failed to update product",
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
      error: { message: "Error: Unable to update product" },
    };
  }
};

const toggleProductStatus = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product/${productId}/toggle-status`, {
      method: "PATCH",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      console.error("Toggle Status Error:", error);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to toggle product status",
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
      error: { message: "Error: Unable to toggle product status" },
    };
  }
};

const toggleNewArrival = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product/${productId}/toggle-new-arrival`, {
      method: "PATCH",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      console.error("Toggle New Arrival Error:", error);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to toggle new arrival",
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
      error: { message: "Error: Unable to toggle new arrival" },
    };
  }
};

const toggleBestSelling = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product/${productId}/toggle-best-selling`, {
      method: "PATCH",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      console.error("Toggle Best Selling Error:", error);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to toggle best selling",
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
      error: { message: "Error: Unable to toggle best selling" },
    };
  }
};

const softDeleteProduct = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product/${productId}/soft-delete`, {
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
          message: error?.message ?? "Failed to delete product",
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
      error: { message: "Error: Unable to delete product" },
    };
  }
};

const deleteProduct = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product/${productId}`, {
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
          message: error?.message ?? "Failed to delete product",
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
      error: { message: "Error: Unable to delete product" },
    };
  }
};

const getProductById = async (productId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/product/${productId}`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["product"] },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to fetch the product",
          status: res.status,
        },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

export type TProductStats = {
  total: number;
  active: number;
  inactive: number;
  addedLast30Days: number;
  inventoryValue: number;
  unitsInStock: number;
};

// Headline numbers for the admin products page (always fresh).
const getProductStatsForAdmin = async (): Promise<{
  data: TProductStats | null;
  error: { message: string } | null;
}> => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${API_URL}/product/admin/stats`, {
      headers: { Cookie: cookieStore.toString() },
      cache: "no-store",
    });
    if (!res.ok) {
      return { data: null, error: { message: "Failed to fetch product stats" } };
    }
    const json = await res.json();
    return { data: json?.data ?? null, error: null };
  } catch {
    return { data: null, error: { message: "Failed to fetch product stats" } };
  }
};

export const productService = {
  createProduct,
  getProducts,
  getProductById,
  getProductByIdForAdmin,
  updateProduct,
  softDeleteProduct,
  deleteProduct,
  toggleProductStatus,
  toggleNewArrival,
  toggleBestSelling,
  getProductsForAdmin,
  getProductStatsForAdmin,
};
