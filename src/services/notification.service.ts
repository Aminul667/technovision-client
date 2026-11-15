import { cookies } from "next/headers";
import { env } from "@/env";
import type { TDashboardNotification } from "@/types/dashboard.type";

const API_URL = env.API_URL;

const markAsRead = async (notificationId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/notification/${notificationId}/read`, {
      method: "PATCH",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to mark notification as read",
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
      error: { message: "Error: Unable to mark notification as read" },
    };
  }
};

export type TNotificationListParams = {
  page?: number;
  limit?: number;
  /** true = read only, false = unread only, undefined = all */
  isRead?: boolean;
};

// The signed-in user's notifications, newest first. Always fresh (no cache):
// the bell shows what's happening now.
const getNotifications = async ({
  page = 1,
  limit = 15,
  isRead,
}: TNotificationListParams = {}) => {
  try {
    const cookieStore = await cookies();
    const qs = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (isRead !== undefined) qs.set("isRead", String(isRead));

    const res = await fetch(`${API_URL}/notification?${qs}`, {
      headers: { Cookie: cookieStore.toString() },
      cache: "no-store",
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to load notifications",
          status: res.status,
        },
      };
    }

    const json = await res.json();
    return {
      data: {
        notifications: (json?.data?.notifications ?? []) as TDashboardNotification[],
        unreadCount: (json?.data?.unreadCount ?? 0) as number,
        meta: (json?.meta ?? { page, limit, total: 0 }) as {
          page: number;
          limit: number;
          total: number;
        },
      },
      error: null,
    };
  } catch (err) {
    console.error(err);
    return { data: null, error: { message: "Error: Unable to load notifications" } };
  }
};

const markAllAsRead = async () => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${API_URL}/notification/read-all`, {
      method: "PATCH",
      headers: { Cookie: cookieStore.toString() },
    });
    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to mark notifications as read",
          status: res.status,
        },
      };
    }
    return { data: true, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to mark notifications as read" },
    };
  }
};

export const notificationService = {
  markAsRead,
  getNotifications,
  markAllAsRead,
};
