"use server";

import {
  notificationService,
  type TNotificationListParams,
} from "@/services/notification.service";
import { revalidateTag } from "next/cache";

// Dashboard overview cards show unread counts too — keep them in step.
const refreshDashboards = () => {
  revalidateTag("user-dashboard", "default");
  revalidateTag("admin-dashboard-overview", "default");
};

export const markNotificationAsRead = async (notificationId: string) => {
  const res = await notificationService.markAsRead(notificationId);
  if (!res?.error) refreshDashboards();
  return res;
};

export const fetchNotifications = async (params: TNotificationListParams) =>
  notificationService.getNotifications(params);

export const markAllNotificationsAsRead = async () => {
  const res = await notificationService.markAllAsRead();
  if (!res?.error) refreshDashboards();
  return res;
};
