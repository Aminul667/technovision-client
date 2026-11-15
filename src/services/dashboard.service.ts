import {
  TDashboardOverviewResponse,
  TUserDashboardResponse,
} from "@/types/dashboard.type";
import { cookies } from "next/headers";
import { env } from "@/env";

const API_URL = env.API_URL;

const getOverview = async (range?: { from?: string; to?: string }) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/dashboard/overview`);
    if (range?.from) url.searchParams.set("from", range.from);
    if (range?.to) url.searchParams.set("to", range.to);
    const requestedUrl = url.toString();

    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["admin-dashboard-overview"], revalidate: 60 },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[dashboardService.getOverview] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to fetch dashboard overview",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
        },
      };
    }

    const json: TDashboardOverviewResponse = await res.json();
    return { data: json.data, error: null };
  } catch (err) {
    console.error("[dashboardService.getOverview] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to fetch dashboard overview",
      },
    };
  }
};

const getMe = async () => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/dashboard/me`;

    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["user-dashboard"], revalidate: 60 },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[dashboardService.getMe] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to fetch user dashboard",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
        },
      };
    }

    const json: TUserDashboardResponse = await res.json();
    return { data: json.data, error: null };
  } catch (err) {
    console.error("[dashboardService.getMe] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to fetch user dashboard",
      },
    };
  }
};

export const dashboardService = {
  getOverview,
  getMe,
};