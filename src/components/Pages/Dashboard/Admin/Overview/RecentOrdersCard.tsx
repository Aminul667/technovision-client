import Link from "next/link";
import { ArrowRight, PoundSterling, ShoppingBag } from "lucide-react";
import type { TDashboardRecentOrder } from "@/types/dashboard.type";
import type { TOrderStatus } from "@/types/order.type";

const STATUS_STYLES: Record<TOrderStatus, string> = {
  PENDING: "bg-warning/5 text-warning ring-warning/20",
  PAID: "bg-success/5 text-success ring-success/20",
  SHIPPED: "bg-primary/5 text-primary ring-primary/20",
  COMPLETED: "bg-primary/5 text-primary ring-primary/20",
  CANCELLED: "bg-destructive/5 text-destructive ring-destructive/20",
  REFUNDED: "bg-muted text-muted-foreground ring-border",
};

const STATUS_DOT: Record<TOrderStatus, string> = {
  PENDING: "bg-warning",
  PAID: "bg-success",
  SHIPPED: "bg-primary",
  COMPLETED: "bg-primary",
  CANCELLED: "bg-destructive",
  REFUNDED: "bg-muted-foreground/60",
};

const formatTime = (iso: string) => {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
};

interface RecentOrdersCardProps {
  orders: TDashboardRecentOrder[];
}

const RecentOrdersCard = ({ orders }: RecentOrdersCardProps) => {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Latest activity from customers
          </p>
        </div>
        <Link
          href="/admin-dashboard/order"
          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/5"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
          <div className="rounded-full bg-muted p-3">
            <ShoppingBag className="h-5 w-5 text-muted-foreground" />
          </div>
          No recent orders yet
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/admin-dashboard/order/${order.id}`}
                className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-primary/5 sm:px-6"
              >
                {order.user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={order.user.image}
                    alt={order.user.name}
                    className="h-10 w-10 shrink-0 rounded-full border border-border object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary to-success text-sm font-semibold text-white">
                    {order.user.name.charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-foreground">
                      {order.user.name}
                    </p>
                    <span className="font-mono text-xs text-muted-foreground">
                      {order.orderNumber}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {order.itemCount} item{order.itemCount === 1 ? "" : "s"} ·{" "}
                    {formatTime(order.createdAt)}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-foreground">
                    <PoundSterling className="h-3.5 w-3.5 text-muted-foreground" />
                    {order.total.toFixed(2)}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${STATUS_STYLES[order.status]}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[order.status]}`}
                    />
                    {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentOrdersCard;