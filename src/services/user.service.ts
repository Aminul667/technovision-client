import { env } from "@/env";
import { TUpdateUserStatus } from "@/schema/user.schema";
import {
  TAdminCustomerDetailResponse,
  TAdminCustomerOrderHistoryResponse,
  TAdminCustomersResponse,
} from "@/types/user.type";
import { cookies } from "next/headers";

const AUTH_URL = env.AUTH_URL;
const API_URL = env.API_URL;

const getSession = async () => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${AUTH_URL}/get-session`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    });

    const session = await res.json();

    if (session === null) {
      return { data: null, error: { message: "Session is missing." } };
    }

    return { data: session, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: { message: "Something Went Wrong" } };
  }
};

const getCustomersForAdmin = async (
  params?: Record<string, string | string[] | undefined>,
) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/user/admin`);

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

    const requestedUrl = url.toString();
    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["admin-customers"] },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[getCustomersForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
        stack?: string;
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to fetch customers",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
          errorMessages: errObj.errorMessages,
          rawBody: rawBody || null,
          stack: errObj.stack,
        },
      };
    }

    const data: TAdminCustomersResponse = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error("[getCustomersForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error ? err.message : "Error: Unable to fetch customers",
      },
    };
  }
};

const getCustomerByIdForAdmin = async (userId: string) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/user/admin/${userId}`;

    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["admin-customer", `admin-customer:${userId}`] },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[getCustomerByIdForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
        stack?: string;
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to fetch the customer",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
          errorMessages: errObj.errorMessages,
          rawBody: rawBody || null,
          stack: errObj.stack,
        },
      };
    }

    const json: TAdminCustomerDetailResponse = await res.json();
    return { data: json.data, error: null };
  } catch (err) {
    console.error("[getCustomerByIdForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to fetch the customer",
      },
    };
  }
};

const getCustomerOrderHistoryForAdmin = async (
  userId: string,
  params?: Record<string, string | string[] | undefined>,
) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/user/admin/${userId}/orders`);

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

    const requestedUrl = url.toString();
    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: {
        tags: [
          "admin-customer-orders",
          `admin-customer-orders:${userId}`,
        ],
      },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[getCustomerOrderHistoryForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
        stack?: string;
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to fetch customer order history",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
          errorMessages: errObj.errorMessages,
          rawBody: rawBody || null,
          stack: errObj.stack,
        },
      };
    }

    const data: TAdminCustomerOrderHistoryResponse = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error("[getCustomerOrderHistoryForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to fetch customer order history",
      },
    };
  }
};

const updateCustomerStatusForAdmin = async (
  userId: string,
  payload: TUpdateUserStatus,
) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/user/admin/${userId}/status`;

    const body: Record<string, unknown> = { status: payload.status };
    if (payload.reason && payload.reason.trim() !== "") {
      body.reason = payload.reason.trim();
    }

    const res = await fetch(requestedUrl, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[updateCustomerStatusForAdmin] backend error", {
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
            "Failed to update customer status",
          status: res.status,
          errorMessages: errObj.errorMessages,
        },
      };
    }

    const json = await res.json();
    return { data: json?.data ?? json, error: null };
  } catch (err) {
    console.error("[updateCustomerStatusForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to update customer status",
      },
    };
  }
};

export type TCustomerStats = {
  total: number;
  joinedLast30Days: number;
  active: number;
  suspended: number;
  banned: number;
  verified: number;
};

// Headline numbers for the admin customers page (always fresh).
const getCustomerStatsForAdmin = async (): Promise<{
  data: TCustomerStats | null;
  error: { message: string } | null;
}> => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${API_URL}/user/admin/stats`, {
      headers: { Cookie: cookieStore.toString() },
      cache: "no-store",
    });
    if (!res.ok) {
      return { data: null, error: { message: "Failed to fetch customer stats" } };
    }
    const json = await res.json();
    return { data: json?.data ?? null, error: null };
  } catch {
    return { data: null, error: { message: "Failed to fetch customer stats" } };
  }
};

export const userService = {
  getCustomerStatsForAdmin,
  getSession,
  getCustomersForAdmin,
  getCustomerByIdForAdmin,
  getCustomerOrderHistoryForAdmin,
  updateCustomerStatusForAdmin,
};

