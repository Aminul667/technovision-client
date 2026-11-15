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
import useDebounce from "@/hooks/useDebounce";
import { TAdminPaymentRow, TOrderStatus } from "@/types/order.type";
import { RefundBadge } from "../../RefundIndicators";
import {
  Calendar,
  CreditCard,
  Package,
  PoundSterling,
  Search,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RowViewLink } from "../../RowLink";

const STATUS_OPTIONS: { value: TOrderStatus | "ALL"; label: string }[] = [
  { value: "ALL", label: "All Statuses" },
  { value: "PAID", label: "Paid" },
  { value: "SHIPPED", label: "Shipped" },
  { value: "COMPLETED", label: "Completed" },
  { value: "REFUNDED", label: "Refunded" },
  // Paid orders an admin later cancelled — they still hold the customer's
  // money unless refunded, so they need to be easy to find.
  { value: "CANCELLED", label: "Cancelled" },
];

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

interface PaymentTableProps {
  payments: TAdminPaymentRow[];
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
}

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

const ROUTE = "/admin-dashboard/payments";

const PaymentTable = ({
  payments,
  currentPage,
  totalPages,
  total,
  limit,
}: PaymentTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get("searchTerm") || "";
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const hasTyped = useRef(false);

  const [status, setStatus] = useState<string>(
    searchParams.get("status") || "ALL",
  );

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

  return (
    <>
      <div className={adminTable.card}>
        {/* Header with Search and Filters */}
        <div className={adminTable.toolbar}>
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className={adminTable.searchIcon} />
                <input
                  type="text"
                  placeholder="Search by order ID, customer, email or payment intent..."
                  value={searchTerm}
                  onChange={(e) => {
                    hasTyped.current = true;
                    setSearchTerm(e.target.value);
                  }}
                  className={adminTable.searchInput}
                />
              </div>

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
            </div>
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden p-4 space-y-3">
          {payments.length > 0 ? (
            payments.map((p, index) => (
              <PaymentCard
                key={p.id}
                payment={p}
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
                  Items
                </th>
                <th className={`${adminTable.th} text-right`}>
                  Amount
                </th>
                <th className={`${adminTable.th}`}>
                  Status
                </th>
                <th className={`${adminTable.th}`}>
                  Paid On
                </th>
                <th className={`${adminTable.th} text-right w-24`}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {payments.length > 0 ? (
                payments.map((p, index) => (
                  <tr
                    key={p.id}
                    className={adminTable.row}
                  >
                    <td className={adminTable.tdMuted}>
                      {startIndex + index + 1}
                    </td>
                    <td className={adminTable.td}>
                      <div className="flex flex-col gap-1">
                        <Link
                          href={`/admin-dashboard/payments/${p.id}`}
                          className="text-sm font-semibold text-foreground hover:text-primary hover:underline transition-colors font-mono"
                        >
                          {p.orderNumber}
                        </Link>
                        {p.paymentIntentId && (
                          <span className="text-xs text-muted-foreground flex items-start gap-1 font-mono">
                            <CreditCard className="w-3 h-3 shrink-0 mt-0.5" />
                            <span className="break-all">
                              {p.paymentIntentId}
                            </span>
                          </span>
                        )}
                      </div>
                    </td>
                    <td className={adminTable.td}>
                      <div className="flex items-center gap-3">
                        {p.user.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.user.image}
                            alt={p.user.name}
                            className="w-9 h-9 rounded-full object-cover border border-border"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center text-white text-sm font-semibold">
                            {p.user.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-foreground truncate max-w-[180px]">
                            {p.user.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                            {p.user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={adminTable.td}>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-foreground">
                        <Package className="w-3 h-3" />
                        {p._count.orderItems}
                      </span>
                    </td>
                    <td className={`${adminTable.td} text-right`}>
                      <span className="text-sm font-bold text-foreground inline-flex items-center justify-end gap-0.5">
                        <PoundSterling className="w-3.5 h-3.5 text-muted-foreground" />
                        {p.total.toFixed(2)}
                      </span>
                      {p.refundedAmount > 0 && (
                        <p className="text-[11px] font-medium text-destructive">
                          − £{p.refundedAmount.toFixed(2)} refunded
                        </p>
                      )}
                    </td>
                    <td className={adminTable.td}>
                      <div className="flex flex-col items-start gap-1">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[p.status]}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[p.status]}`}
                          />
                          {p.status.charAt(0) + p.status.slice(1).toLowerCase()}
                        </span>
                        <RefundBadge {...p} size="sm" />
                      </div>
                    </td>
                    <td className={adminTable.td}>
                      <div className="text-sm text-foreground flex items-start gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
                        <div>
                          <p className="text-foreground">
                            {formatDateTime(p.paidAt)}
                          </p>
                          {p.shippedAt && (
                            <p className="text-xs text-primary">
                              Shipped {formatDateTime(p.shippedAt)}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className={`${adminTable.td} text-right`}>
                      <RowViewLink href={`/admin-dashboard/payments/${p.id}`} label={`View payment for order #${p.orderNumber}`} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center">
                    <EmptyInline />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {payments.length > 0 && (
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

      {payments.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 px-4">
          <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
            <Wallet className="h-7 w-7 text-primary" />
          </div>
          <p className="text-center text-foreground font-medium">
            No payments to display
          </p>
          <p className="text-center text-muted-foreground text-sm mt-1">
            Try adjusting your filters or come back later
          </p>
        </div>
      )}
    </>
  );
};

const PaymentCard = ({
  payment,
  index,
  startIndex,
}: {
  payment: TAdminPaymentRow;
  index: number;
  startIndex: number;
}) => (
  <Link
    href={`/admin-dashboard/payments/${payment.id}`}
    className="block bg-card border border-border rounded-lg p-4 space-y-3 hover:shadow-md hover:border-primary/20 transition-all"
  >
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground font-medium">
          #{startIndex + index + 1}
        </p>
        <span className="text-sm font-semibold text-foreground font-mono">
          {payment.orderNumber}
        </span>
        {payment.paymentIntentId && (
          <p className="text-xs text-muted-foreground font-mono mt-0.5 break-all">
            <CreditCard className="w-3 h-3 inline-block mr-1" />
            {payment.paymentIntentId}
          </p>
        )}
      </div>
      <div className="flex flex-col items-end gap-1">
        <span
          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[payment.status]}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[payment.status]}`}
          />
          {payment.status.charAt(0) + payment.status.slice(1).toLowerCase()}
        </span>
        <RefundBadge {...payment} size="sm" />
      </div>
    </div>

    <div className="flex items-center gap-3">
      {payment.user.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={payment.user.image}
          alt={payment.user.name}
          className="w-9 h-9 rounded-full object-cover border border-border"
        />
      ) : (
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center text-white text-sm font-semibold">
          {payment.user.name.charAt(0).toUpperCase()}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {payment.user.name}
        </p>
        <p className="text-xs text-muted-foreground truncate">{payment.user.email}</p>
      </div>
    </div>

    <div className="flex items-center justify-between text-sm">
      <span className="inline-flex items-center gap-1.5 text-foreground">
        <Package className="w-4 h-4 text-muted-foreground" />
        {payment._count.orderItems} item
        {payment._count.orderItems === 1 ? "" : "s"}
      </span>
      <div className="text-right">
        <span className="font-bold text-foreground inline-flex items-center gap-0.5">
          <PoundSterling className="w-3.5 h-3.5 text-muted-foreground" />
          {payment.total.toFixed(2)}
        </span>
        {payment.refundedAmount > 0 && (
          <p className="text-[11px] font-medium text-destructive">
            − £{payment.refundedAmount.toFixed(2)} refunded
          </p>
        )}
      </div>
    </div>

    <div className="text-xs text-muted-foreground flex items-center gap-1.5 pt-2 border-t border-border">
      <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
      Paid {formatDateTime(payment.paidAt)}
    </div>
  </Link>
);

const EmptyInline = () => (
  <div className="flex flex-col items-center justify-center py-8">
    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
      <Search className="w-8 h-8 text-muted-foreground" />
    </div>
    <p className="text-foreground font-medium mb-1">No payments found</p>
    <p className="text-muted-foreground text-sm">Try adjusting your search or filters</p>
  </div>
);

export default PaymentTable;
