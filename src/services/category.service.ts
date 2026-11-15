import { env } from "@/env";
import { TCategory } from "@/schema";
import { cookies } from "next/headers";

const API_URL = env.API_URL;

const createCategory = async (categoryData: TCategory) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/category`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(categoryData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to create category",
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
      error: { message: "Error: Unable to create category" },
    };
  }
};

const getCategories = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/category`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["categories"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch categories" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch (err) {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const deleteCategory = async (categoryId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/category/soft-delete/${categoryId}`, {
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
          message: error?.message ?? "Failed to delete category",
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
      error: { message: "Error: Unable to delete category" },
    };
  }
};

const updateCategory = async (categoryId: string, categoryData: TCategory) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/category/${categoryId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(categoryData),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to update category",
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
      error: { message: "Error: Unable to update category" },
    };
  }
};

const reorderCategories = async (orderedIds: string[]) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/category/reorder`, {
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
          message: error?.message ?? "Failed to reorder categories",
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
      error: { message: "Error: Unable to reorder categories" },
    };
  }
};

export const categoryService = {
  createCategory,
  getCategories,
  deleteCategory,
  updateCategory,
  reorderCategories,
};
