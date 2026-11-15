"use client";

import { adminTable } from "@/components/Shared/UI/adminTable";
import RowsPerPageSelect from "@/components/Shared/UI/RowsPerPageSelect";
import PaginationControl from "@/components/Shared/UI/PaginationControl";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useDebounce from "@/hooks/useDebounce";
import { TAdminOrder, TOrderStatus } from "@/types/order.type";
import {
  Calendar,
  CreditCard,
  Filter,
  MapPin,
  Package,
  PoundSterling,
  RotateCcw,
  Search,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import OrderCard from "./OrderCard";
import { RowViewLink } from "../../RowLink";

const STATUS_OPTIONS: { value: TOrderStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All Statuses" },
  { value: "PENDING", label: "Pending (abandoned)" },
  { value: "PAID", label: "Paid" },
  { value: "SHIPPED", label: "Shipped" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
  { value: "REFUNDED", label: "Refunded" },
];

const SORT_OPTIONS: { value: string; label: string }[] = [
  { value: "createdAt", label: "Created date" },
  { value: "total", label: "Order total" },
  { value: "status", label: "Status" },
];

export const STATUS_STYLES: Record<TOrderStatus, string> = {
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

interface OrderTableProps {
  orders: TAdminOrder[];
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
}

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ROUTE = "/admin-dashboard/order";

const OrderTable = ({
  orders,
  currentPage,
  totalPages,
  total,
  limit,
}: OrderTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search
  const initialSearch = searchParams.get("searchTerm") || "";
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const hasTyped = useRef(false);

  // Filter state (synced from URL)
  const [status, setStatus] = useState<string>(searchParams.get("status") || "ALL");
  const [shippingCity, setShippingCity] = useState(
    searchParams.get("shippingCity") || "",
  );
  const [shippingCountry, setShippingCountry] = useState(
    searchParams.get("shippingCountry") || "",
  );
  const [minTotal, setMinTotal] = useState(searchParams.get("minTotal") || "");
  const [maxTotal, setMaxTotal] = useState(searchParams.get("maxTotal") || "");
  const [from, setFrom] = useState(searchParams.get("from") || "");
  const [to, setTo] = useState(searchParams.get("to") || "");
  const [sortBy, setSortBy] = useState(searchParams.get("sortBy") || "createdAt");
  const [sortOrder, setSortOrder] = useState(searchParams.get("sortOrder") || "desc");
  const [showFilters, setShowFilters] = useState(false);

  // Sync search term to URL
  useEffect(() => {
    if (!hasTyped.current) return;
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedSearchTerm) params.set("searchTerm", debouncedSearchTerm);
    else params.delete("searchTerm");
    params.delete("page");
    router.push(`${ROUTE}${params.toString() ? `?${params.toString()}` : ""}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm]);

  const startIndex = (currentPage - 1) * limit;

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    const setOrDelete = (key: string, val: string) => {
      if (val && val.trim() !== "") params.set(key, val.trim());
      else params.delete(key);
    };

    if (status && status !== "ALL") params.set("status", status);
    else params.delete("status");
    setOrDelete("shippingCity", shippingCity);
    setOrDelete("shippingCountry", shippingCountry);
    setOrDelete("minTotal", minTotal);
    setOrDelete("maxTotal", maxTotal);
    setOrDelete("from", from);
    setOrDelete("to", to);
    setOrDelete("sortBy", sortBy);
    setOrDelete("sortOrder", sortOrder);
    params.delete("page");

    router.push(`${ROUTE}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const resetFilters = () => {
    setStatus("ALL");
    setShippingCity("");
    setShippingCountry("");
    setMinTotal("");
    setMaxTotal("");
    setFrom("");
    setTo("");
    setSortBy("createdAt");
    setSortOrder("desc");
    setSearchTerm("");
    hasTyped.current = true;
    router.push(ROUTE);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchParams.get("status")) count++;
    if (searchParams.get("shippingCity")) count++;
    if (searchParams.get("shippingCountry")) count++;
    if (searchParams.get("minTotal")) count++;
    if (searchParams.get("maxTotal")) count++;
    if (searchParams.get("from")) count++;
    if (searchParams.get("to")) count++;
    if (searchParams.get("userId")) count++;
    return count;
  }, [searchParams]);

  return (
    <>
      <div className={adminTable.card}>
        {/* Header with Search and Filters */}
        <div className={adminTable.toolbar}>
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className={adminTable.searchIcon} />
                <input
                  type="text"
                  placeholder="Search by order ID, name, email, city, postcode or phone..."
                  value={searchTerm}
                  onChange={(e) => {
                    hasTyped.current = true;
                    setSearchTerm(e.target.value);
                  }}
                  className={adminTable.searchInput}
                />
              </div>

              {/* Status quick filter */}
              <div className="flex gap-2">
                <Select
                  value={status}
                  onValueChange={(v) => {
                    setStatus(v);
                    const params = new URLSearchParams(searchParams.toString());
                    if (v && v !== "ALL") params.set("status", v);
                    else params.delete("status");
                    params.delete("page");
                    router.push(
                      `${ROUTE}${params.toString() ? `?${params.toString()}` : ""}`,
                    );
                  }}
                >
                  <SelectTrigger className="w-full data-[size=default]:h-11 md:w-44">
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

                <Button
                  type="button"
                  onClick={() => setShowFilters((prev) => !prev)}
                  className={adminTable.ghostButton}
                >
                  <Filter className="w-4 h-4 mr-1" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="ml-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-primary text-white text-xs font-semibold">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-border">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Shipping City
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. London"
                    value={shippingCity}
                    onChange={(e) => setShippingCity(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Shipping Country
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. UK"
                    value={shippingCountry}
                    onChange={(e) => setShippingCountry(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Min Total (£)
                  </label>
                  <input
                    type="number"
                    min={0}
                    placeholder="50"
                    value={minTotal}
                    onChange={(e) => setMinTotal(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Max Total (£)
                  </label>
                  <input
                    type="number"
                    min={0}
                    placeholder="500"
                    value={maxTotal}
                    onChange={(e) => setMaxTotal(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    From
                  </label>
                  <input
                    type="date"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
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
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Sort By
                  </label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SORT_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                    Order
                  </label>
                  <Select value={sortOrder} onValueChange={setSortOrder}>
                    <SelectTrigger className="w-full h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="desc">Descending</SelectItem>
                      <SelectItem value="asc">Ascending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="sm:col-span-2 lg:col-span-4 flex flex-col sm:flex-row gap-2 sm:justify-end pt-2">
                  <Button
                    type="button"
                    onClick={resetFilters}
                    className="bg-card border border-border text-foreground hover:bg-muted/50 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 mr-1" />
                    Reset
                  </Button>
                  <Button
                    type="button"
                    onClick={applyFilters}
                    className="bg-primary hover:bg-primary/90 text-white cursor-pointer"
                  >
                    Apply Filters
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden p-4 space-y-3">
          {orders.length > 0 ? (
            orders.map((order, index) => (
              <OrderCard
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

        {/* Desktop Table */}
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
                  Customer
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
                <th className={`${adminTable.th} text-right w-24`}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order, index) => (
                  <tr
                    key={order.id}
                    className={adminTable.row}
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
                      <div className="flex items-center gap-3">
                        {order.user.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={order.user.image}
                            alt={order.user.name}
                            className="w-9 h-9 rounded-full object-cover border border-border"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center text-white text-sm font-semibold">
                            {order.user.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate max-w-[180px]">
                            {order.user.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                            {order.user.email}
                          </p>
                        </div>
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
                            {order.shippingCountry} · {order.shippingPostalCode}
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
                      <div className="flex flex-col items-start gap-1">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[order.status]}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[order.status]}`}
                          />
                          {order.status.charAt(0) +
                            order.status.slice(1).toLowerCase()}
                        </span>
                        {order.refundedAmount > 0 &&
                          order.status !== "REFUNDED" && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-warning/10 text-warning ring-1 ring-warning/20">
                              <span className="w-1.5 h-1.5 rounded-full bg-warning" />
                              Partially refunded
                            </span>
                          )}
                      </div>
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
                    <td className={`${adminTable.td} text-right`}>
                      <RowViewLink href={`/admin-dashboard/order/${order.id}`} label={`View order #${order.orderNumber}`} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center">
                    <EmptyInline />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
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

      {/* Outer Empty state (when truly no data and no active filters) */}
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

const EmptyInline = () => (
  <div className="flex flex-col items-center justify-center py-8">
    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
      <Search className="w-8 h-8 text-muted-foreground" />
    </div>
    <p className="text-foreground font-medium mb-1">No orders found</p>
    <p className="text-muted-foreground text-sm">Try adjusting your search or filters</p>
  </div>
);

export default OrderTable;