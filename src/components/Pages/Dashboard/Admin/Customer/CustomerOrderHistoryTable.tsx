"use client";

import { adminTable } from "@/components/Shared/UI/adminTable";
import RowsPerPageSelect from "@/components/Shared/UI/RowsPerPageSelect";
import PaginationControl from "@/components/Shared/UI/PaginationControl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TAdminCustomerOrderHistoryItem,
  TAdminCustomerRecentOrder,
} from "@/types/user.type";
import {
  Calendar,
  CreditCard,
  MapPin,
  Package,
  PoundSterling,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const STATUS_OPTIONS: {
  value: TAdminCustomerRecentOrder["status"] | "ALL";
  label: string;
}[] = [
  { value: "ALL", label: "All Statuses" },
  { value: "PENDING", label: "Pending" },
  { value: "PAID", label: "Paid" },
  { value: "SHIPPED", label: "Shipped" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "REFUNDED", label: "Refunded" },
];

const STATUS_STYLES: Record<TAdminCustomerRecentOrder["status"], string> = {
  PENDING: "bg-warning/10 text-warning ring-1 ring-warning/20",
  PAID: "bg-success/10 text-success ring-1 ring-success/20",
  SHIPPED: "bg-primary/10 text-primary ring-1 ring-primary/20",
  COMPLETED: "bg-primary/10 text-primary ring-1 ring-primary/20",
  CANCELLED: "bg-destructive/10 text-destructive ring-1 ring-destructive/20",
  REFUNDED: "bg-muted text-foreground ring-1 ring-border",
};

const STATUS_DOT: Record<TAdminCustomerRecentOrder["status"], string> = {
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

const formatDateTime = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

interface CustomerOrderHistoryTableProps {
  userId: string;
  orders: TAdminCustomerOrderHistoryItem[];
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
}

const CustomerOrderHistoryTable = ({
  userId,
  orders,
  currentPage,
  totalPages,
  total,
  limit,
}: CustomerOrderHistoryTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const ROUTE = `/admin-dashboard/customers/${userId}/orders`;

  const [status, setStatus] = useState<string>(
    searchParams.get("status") || "ALL",
  );
  const [from, setFrom] = useState(searchParams.get("from") || "");
  const [to, setTo] = useState(searchParams.get("to") || "");

  const startIndex = (currentPage - 1) * limit;

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "ALL" && value.trim() !== "")
      params.set(key, value.trim());
    else params.delete(key);
    params.delete("page");
    router.push(`${ROUTE}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <>
      <div className={adminTable.card}>
        <div className={adminTable.toolbar}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                Status
              </label>
              <Select
                value={status}
                onValueChange={(v) => {
                  setStatus(v);
                  updateParam("status", v);
                }}
              >
                <SelectTrigger className="w-full h-10">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                From
              </label>
              <input
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                onBlur={(e) => updateParam("from", e.target.value)}
                className="w-full h-10 px-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                To
              </label>
              <input
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                onBlur={(e) => updateParam("to", e.target.value)}
                className="w-full h-10 px-3 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden p-4 space-y-3">
          {orders.length > 0 ? (
            orders.map((order, index) => (
              <OrderHistoryCard
                key={order.id}
                order={order}
                index={index}
                startIndex={startIndex}
              />
            ))
          ) : (
            <EmptyInline />
          )}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={adminTable.headRow}>
                <th className={`${adminTable.th} w-12`}>
                  #
                </th>
                <th className={`${adminTable.th}`}>
                  Order
                </th>
                <th className={`${adminTable.th}`}>
                  Shipping
                </th>
                <th className={`${adminTable.th}`}>
                  Items
                </th>
                <th className={`${adminTable.th} text-right`}>
                  Total
                </th>
                <th className={`${adminTable.th}`}>
                  Status
                </th>
                <th className={`${adminTable.th}`}>
                  Placed
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order, index) => (
                  <tr
                    key={order.id}
                    className={`${adminTable.row} group`}
                  >
                    <td className={adminTable.tdMuted}>
                      {startIndex + index + 1}
                    </td>
                    <td className={adminTable.td}>
                      <div className="flex flex-col gap-1">
                        <Link
                          href={`/admin-dashboard/order/${order.id}`}
                          className="text-sm font-semibold text-foreground hover:text-primary hover:underline transition-colors font-mono"
                        >
                          {order.orderNumber}
                        </Link>
                        {order.paymentIntentId && (
                          <span className="text-xs text-muted-foreground flex items-start gap-1 font-mono">
                            <CreditCard className="w-3 h-3 shrink-0 mt-0.5" />
                            <span className="break-all">
                              {order.paymentIntentId}
                            </span>
                          </span>
                        )}
                      </div>
                    </td>
                    <td className={adminTable.td}>
                      <div className="text-sm text-foreground flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-medium text-foreground truncate max-w-[160px]">
                            {order.shippingCity}
                          </p>
                          <p className="text-xs text-muted-foreground truncate max-w-[160px]">
                            {order.shippingCountry} ·{" "}
                            {order.shippingPostalCode}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={adminTable.td}>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-foreground">
                        <Package className="w-3 h-3" />
                        {order._count.orderItems}
                      </span>
                    </td>
                    <td className={`${adminTable.td} text-right`}>
                      <span className="text-sm font-bold text-foreground inline-flex items-center justify-end gap-0.5">
                        <PoundSterling className="w-3.5 h-3.5 text-muted-foreground" />
                        {order.total.toFixed(2)}
                      </span>
                    </td>
                    <td className={adminTable.td}>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[order.status]}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[order.status]}`}
                        />
                        {order.status.charAt(0) +
                          order.status.slice(1).toLowerCase()}
                      </span>
                    </td>
                    <td className={adminTable.td}>
                      <div className="text-sm text-foreground flex items-start gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                        <div>
                          <p className="text-foreground">
                            {formatDate(order.createdAt)}
                          </p>
                          {order.paidAt && (
                            <p className="text-xs text-success">
                              Paid {formatDateTime(order.paidAt)}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <EmptyInline />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {orders.length > 0 && (
          <div className={adminTable.footer}>
            <RowsPerPageSelect limit={limit} />
            <div className="[&>div]:pt-0 [&>div]:gap-2">
              <PaginationControl
                currentPage={currentPage}
                totalPages={totalPages}
                total={total}
                limit={limit}
              />
            </div>
          </div>
        )}
      </div>

      {orders.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
            <ShoppingBag className="h-7 w-7 text-primary" />
          </div>
          <p className="text-center text-foreground font-medium">
            No orders to display
          </p>
          <p className="text-center text-muted-foreground text-sm mt-1">
            Try adjusting your filters or come back later
          </p>
        </div>
      )}
    </>
  );
};

const OrderHistoryCard = ({
  order,
  index,
  startIndex,
}: {
  order: TAdminCustomerOrderHistoryItem;
  index: number;
  startIndex: number;
}) => (
  <div className="bg-card border border-border rounded-lg p-4 space-y-3">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground font-medium">
          #{startIndex + index + 1}
        </p>
        <Link
          href={`/admin-dashboard/order/${order.id}`}
          className="text-sm font-semibold text-foreground hover:text-primary hover:underline font-mono"
        >
          {order.orderNumber}
        </Link>
        {order.paymentIntentId && (
          <p className="text-xs text-muted-foreground font-mono mt-0.5 break-all">
            <CreditCard className="w-3 h-3 inline-block mr-1" />
            {order.paymentIntentId}
          </p>
        )}
      </div>
      <span
        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[order.status]}`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[order.status]}`}
        />
        {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
      </span>
    </div>

    <div className="flex items-start gap-1.5 text-sm text-foreground">
      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
      <div className="min-w-0">
        <p className="font-medium text-foreground truncate">
          {order.shippingCity}
        </p>
        <p className="text-xs text-muted-foreground truncate">
          {order.shippingCountry} · {order.shippingPostalCode}
        </p>
      </div>
    </div>

    <div className="flex items-center justify-between text-sm">
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <Package className="w-4 h-4 text-muted-foreground" />
        {order._count.orderItems} item
        {order._count.orderItems === 1 ? "" : "s"}
      </span>
      <span className="font-bold text-foreground inline-flex items-center gap-0.5">
        <PoundSterling className="w-3.5 h-3.5 text-muted-foreground" />
        {order.total.toFixed(2)}
      </span>
    </div>

    <div className="text-xs text-muted-foreground flex items-center gap-1.5 pt-2 border-t border-border">
      <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
      Placed {formatDate(order.createdAt)}
    </div>
  </div>
);

const EmptyInline = () => (
  <div className="flex flex-col items-center justify-center py-8">
    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
      <ShoppingBag className="w-8 h-8 text-muted-foreground" />
    </div>
    <p className="text-foreground font-medium mb-1">No orders found</p>
    <p className="text-muted-foreground text-sm">Try adjusting your filters</p>
  </div>
);

export default CustomerOrderHistoryTable;