"use client";

import { TOrder, TOrderStatus } from "@/types/order.type";
import {
  Calendar,
  Package,
  PoundSterling,
  ShoppingBag,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { RowViewLink } from "../../RowLink";

const STATUS_STYLES: Record<TOrderStatus, string> = {
  PENDING: "bg-warning/10 text-warning ring-1 ring-warning/20",
  PAID: "bg-success/10 text-success ring-1 ring-success/20",
  SHIPPED: "bg-primary/10 text-primary ring-1 ring-primary/20",
  COMPLETED: "bg-primary/10 text-primary ring-1 ring-primary/20",
  CANCELLED: "bg-destructive/10 text-destructive ring-1 ring-destructive/20",
  REFUNDED: "bg-muted text-foreground ring-1 ring-border",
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

const StatusBadge = ({ status }: { status: TOrderStatus }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}
  >
    <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]}`} />
    {status.charAt(0) + status.slice(1).toLowerCase()}
  </span>
);

const PartiallyRefundedBadge = () => (
  <span className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2 py-0.5 text-[11px] font-semibold text-warning ring-1 ring-warning/20">
    <span className="h-1.5 w-1.5 rounded-full bg-warning" />
    Partially refunded
  </span>
);

const Thumb = ({ src, alt }: { src: string; alt: string }) => (
  <div className="relative size-9 shrink-0 overflow-hidden rounded-lg border border-border bg-muted/50">
    {src ? (
      <Image src={src} alt={alt} fill sizes="36px" className="object-cover" />
    ) : (
      <div className="flex size-full items-center justify-center">
        <Package className="size-4 text-muted-foreground" />
      </div>
    )}
  </div>
);

const UserOrderList = ({ orders }: { orders: TOrder[] }) => {

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-16 shadow-sm">
        <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-primary/5">
          <ShoppingBag className="size-7 text-primary" />
        </div>
        <p className="font-medium text-foreground">No orders yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Your orders will appear here once you place one.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      {/* Mobile card view */}
      <div className="space-y-3 p-4 md:hidden">
        {orders.map((order) => {
          const itemsCount = order.orderItems.reduce(
            (sum, item) => sum + item.quantity,
            0,
          );
          return (
            <Link
              key={order.id}
              href={`/dashboard/orders/${order.id}`}
              className="block rounded-lg border border-border p-4 transition-all hover:border-primary/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-sm font-semibold text-foreground">
                  {order.orderNumber}
                </span>
                <div className="flex flex-wrap items-center justify-end gap-1">
                  <StatusBadge status={order.status} />
                  {order.refundedAmount > 0 && order.status !== "REFUNDED" && (
                    <PartiallyRefundedBadge />
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="size-3.5 text-muted-foreground" />
                  {formatDate(order.createdAt)}
                  <span className="text-muted-foreground/60">·</span>
                  {itemsCount} item{itemsCount === 1 ? "" : "s"}
                </div>
                <span className="inline-flex items-center gap-0.5 text-sm font-bold text-foreground">
                  <PoundSterling className="size-3.5 text-muted-foreground" />
                  {order.total.toFixed(2)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full table-fixed">
          <thead>
            <tr className="border-b border-border bg-gradient-to-r from-muted/50 to-muted/50">
              <th className="w-14 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground">
                #
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground">
                Order
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground">
                Items
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground">
                Total
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground">
                Placed
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-foreground">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => {
              const itemsCount = order.orderItems.reduce(
                (sum, item) => sum + item.quantity,
                0,
              );
              const firstItem = order.orderItems[0];

              return (
                <tr
                  key={order.id}
                  className="border-b border-border transition-colors hover:bg-primary/5"
                >
                  <td className="px-4 py-4 text-sm font-medium text-muted-foreground">
                    {index + 1}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      {firstItem && (
                        <Thumb
                          src={firstItem.image}
                          alt={firstItem.productName}
                        />
                      )}
                      <Link
                        href={`/dashboard/orders/${order.id}`}
                        className="font-mono text-sm font-semibold text-foreground transition-colors hover:text-primary hover:underline"
                      >
                        {order.orderNumber}
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-foreground">
                      <Package className="size-3" />
                      {itemsCount}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-0.5 text-sm font-bold text-foreground">
                      <PoundSterling className="size-3.5 text-muted-foreground" />
                      {order.total.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col items-start gap-1">
                      <StatusBadge status={order.status} />
                      {order.refundedAmount > 0 &&
                        order.status !== "REFUNDED" && (
                          <PartiallyRefundedBadge />
                        )}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-start gap-1.5 text-sm text-foreground">
                      <Calendar className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                      <div>
                        <p className="text-foreground">
                          {formatDate(order.createdAt)}
                        </p>
                        {order.trackingNumber && (
                          <p className="inline-flex items-center gap-1 text-xs text-primary">
                            <Truck className="size-3" />
                            {order.trackingNumber}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <RowViewLink href={`/dashboard/orders/${order.id}`} label={`View order #${order.orderNumber}`} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserOrderList;