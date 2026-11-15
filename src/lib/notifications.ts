import {
  Bell,
  CheckCircle2,
  Package,
  RefreshCcw,
  ShoppingBag,
  Star,
  Tag,
  UserPlus,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import type { TDashboardNotification } from "@/types/dashboard.type";

// Shared by the header bell and the dashboard overview cards, so a
// notification looks and links the same everywhere.

export type TNotificationScope = "admin" | "user";

type TNotificationMeta = { icon: LucideIcon; iconBg: string; iconColor: string };

const TYPE_META: Record<string, TNotificationMeta> = {
  ORDER_CONFIRMED: { icon: ShoppingBag, iconBg: "bg-success/10", iconColor: "text-success" },
  ORDER_SHIPPED: { icon: Package, iconBg: "bg-primary/10", iconColor: "text-primary" },
  ORDER_COMPLETED: { icon: CheckCircle2, iconBg: "bg-primary/10", iconColor: "text-primary" },
  ORDER_CANCELLED: { icon: XCircle, iconBg: "bg-destructive/10", iconColor: "text-destructive" },
  ORDER_REFUNDED: { icon: RefreshCcw, iconBg: "bg-destructive/10", iconColor: "text-destructive" },
  REVIEW: { icon: Star, iconBg: "bg-warning/10", iconColor: "text-warning" },
  CUSTOMER: { icon: UserPlus, iconBg: "bg-primary/10", iconColor: "text-primary" },
  OFFER: { icon: Tag, iconBg: "bg-primary/10", iconColor: "text-primary" },
};

const FALLBACK_META: TNotificationMeta = {
  icon: Bell,
  iconBg: "bg-muted",
  iconColor: "text-muted-foreground",
};

export const getNotificationMeta = (type: string) =>
  TYPE_META[type] ?? FALLBACK_META;

const ORDER_TYPES = new Set([
  "ORDER_CONFIRMED",
  "ORDER_SHIPPED",
  "ORDER_COMPLETED",
  "ORDER_CANCELLED",
  "ORDER_REFUNDED",
]);

/** Where clicking a notification goes, for admins or customers. */
export const getNotificationHref = (
  n: TDashboardNotification,
  scope: TNotificationScope,
): string | null => {
  const meta = n.metadata ?? {};
  const str = (key: string) => {
    const v = meta[key];
    return typeof v === "string" && v.length > 0 ? v : null;
  };

  const orderId = str("orderId");
  if (scope === "user") {
    if (orderId) return `/dashboard/orders/${orderId}`;
    return ORDER_TYPES.has(n.type) ? "/dashboard/orders" : null;
  }

  if (orderId) return `/admin-dashboard/order/${orderId}`;
  if (ORDER_TYPES.has(n.type)) return "/admin-dashboard/order";

  switch (n.type) {
    case "CUSTOMER": {
      const customerId = str("customerId") ?? str("userId");
      return customerId
        ? `/admin-dashboard/customers/${customerId}`
        : "/admin-dashboard/customers";
    }
    case "OFFER": {
      const offerId = str("offerId");
      return offerId ? `/admin-dashboard/offers/${offerId}` : "/admin-dashboard/offers";
    }
    case "REVIEW": {
      const productId = str("productId");
      return productId
        ? `/admin-dashboard/products/${productId}`
        : "/admin-dashboard/products";
    }
    default:
      return null;
  }
};

/** "just now", "5m ago", "3h ago", "2d ago", then a date. */
export const formatNotificationTime = (iso: string) => {
  const d = new Date(iso);
  const minutes = Math.floor((Date.now() - d.getTime()) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};
