import { env } from "@/env";
import { TContactFormValue } from "@/schema";
import { cookies } from "next/headers";

const API_URL = env.API_URL;

export interface FilterOptions {
  categories: { id: string; name: string }[];
  brands: { id: string; name: string }[];
  rams: string[];
  storages: string[];
  processors: string[];
  screenSizes: string[];
  priceRange: { min: number; max: number };
}

const getFilterOptions = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/meta/filter-options`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["filter-options"] },
    });

    if (!res.ok) {
      return {
        data: null,
        error: { message: "Failed to fetch filter options" },
      };
    }

    const data = await res.json();
    return { data, error: null };
  } catch {
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const submitContact = async (payload: TContactFormValue) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/meta/contact`;

    const res = await fetch(requestedUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[submitContact] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to send your message",
          status: res.status,
          errorMessages: errObj.errorMessages,
        },
      };
    }

    const json = await res.json();
    return { data: json?.data ?? json, error: null };
  } catch (err) {
    console.error("[submitContact] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to send your message",
      },
    };
  }
};

export const metaService = {
  getFilterOptions,
  submitContact,
};
