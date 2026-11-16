import { env } from "@/env";
import { TProductProps } from "@/types/product.type";

const API_URL = env.API_URL;

// "You may also like" — nearest neighbours of the product in the assistant's
// product index. Pure SQL on the backend (no AI call), so it's cheap; cached
// for an hour and dropped with the rest of the product cache on product edits.
const getSimilarProducts = async (productId: string, limit = 12) => {
  try {
    const res = await fetch(
      `${API_URL}/assistant/similar/${encodeURIComponent(productId)}?limit=${limit}`,
      { next: { revalidate: 3600, tags: ["products"] } },
    );

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch similar products" },
      };
    }

    const json = await res.json();
    return { data: (json?.data ?? []) as TProductProps[], error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

export const assistantService = {
  getSimilarProducts,
};
