import Link from "next/link";
import { ArrowRight, PoundSterling, ShoppingBag, Truck } from "lucide-react";
import type { TUserDashboardRecentOrder } from "@/types/dashboard.type";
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

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const toTitle = (status: TOrderStatus) =>
  status.charAt(0) + status.slice(1).toLowerCase();

interface UserRecentOrdersProps {
  orders: TUserDashboardRecentOrder[];
}

const UserRecentOrders = ({ orders }: UserRecentOrdersProps) => {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Recent Orders</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Your latest purchases and their status
          </p>
        </div>
        <Link
          href="/dashboard/orders"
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
          No orders yet
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {orders.map((order) => (
            <li
              key={order.id}
              className="flex items-center gap-3 px-5 py-3.5 sm:px-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary to-success text-white">
                <ShoppingBag className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-medium text-foreground">
                    Order {order.orderNumber}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${STATUS_STYLES[order.status]}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[order.status]}`}
                    />
                    {toTitle(order.status)}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {order.itemCount} item{order.itemCount === 1 ? "" : "s"} ·{" "}
                  {formatDate(order.createdAt)}
                  {order.trackingNumber &&
                    (order.trackingLink ? (
                      <a
                        href={order.trackingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 inline-flex items-center gap-1 text-primary hover:text-primary/80 hover:underline"
                      >
                        <Truck className="h-3 w-3" />
                        {order.carrier ? `${order.carrier} · ` : ""}
                        <span className="font-mono">
                          {order.trackingNumber}
                        </span>
                      </a>
                    ) : (
                      <span className="ml-1 inline-flex items-center gap-1 text-primary">
                        <Truck className="h-3 w-3" />
                        {order.carrier ? `${order.carrier} · ` : ""}
                        <span className="font-mono">
                          {order.trackingNumber}
                        </span>
                      </span>
                    ))}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-foreground">
                <PoundSterling className="h-3.5 w-3.5 text-muted-foreground" />
                {order.total.toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserRecentOrders;