"use client";

import PaginationControl from "@/components/Shared/UI/PaginationControl";
import { TOrderStatus, TUserPaymentRow } from "@/types/order.type";
import { RefundBadge } from "../../RefundIndicators";
import {
  Calendar,
  ChevronRight,
  ExternalLink,
  Package,
  PoundSterling,
  Truck,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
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

interface UserPaymentTableProps {
  payments: TUserPaymentRow[];
  currentPage: number;
  totalPages: number;
  total: number;
  limit: number;
}

const ROUTE = "/dashboard/payments";
const detailHref = (id: string) => `/dashboard/payments/${id}`;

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

const toTitle = (status: TOrderStatus) =>
  status.charAt(0) + status.slice(1).toLowerCase();

const StatusBadge = ({ status }: { status: TOrderStatus }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[status]}`}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[status]}`} />
    {toTitle(status)}
  </span>
);

const UserPaymentTable = ({
  payments,
  currentPage,
  totalPages,
  total,
  limit,
}: UserPaymentTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const startIndex = (currentPage - 1) * limit;

  return (
    <>
      <div className="w-full bg-card rounded-xl border border-border shadow-sm">
        {/* Mobile Card View */}
        <div className="md:hidden p-4 space-y-3">
          {payments.length > 0 ? (
            payments.map((p) => <PaymentCard key={p.id} payment={p} />)
          ) : (
            <EmptyInline />
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-linear-to-r from-muted/50 to-muted/50 border-b border-border">
                <th className="px-4 py-3 text-left text-xs font-semibold text-foreground uppercase tracking-wide w-12">
                  #
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-foreground uppercase tracking-wide">
                  Order
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-foreground uppercase tracking-wide">
                  Items
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-foreground uppercase tracking-wide">
                  Amount
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-foreground uppercase tracking-wide">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-foreground uppercase tracking-wide">
                  Paid On
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-foreground uppercase tracking-wide">
                  Tracking
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-foreground uppercase tracking-wide w-24">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {payments.length > 0 ? (
                payments.map((p, index) => (
                  <tr
                    key={p.id}
                    className="border-b border-border hover:bg-primary/5 transition-colors"
                  >
                    <td className="px-4 py-4 text-sm text-muted-foreground font-medium">
                      {startIndex + index + 1}
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={detailHref(p.id)}
                        className="text-sm font-semibold text-foreground font-mono transition-colors hover:text-primary hover:underline"
                      >
                        {p.orderNumber}
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-foreground">
                        <Package className="w-3 h-3" />
                        {p._count.orderItems}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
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
                    <td className="px-4 py-4">
                      <div className="flex flex-col items-start gap-1">
                        <StatusBadge status={p.status} />
                        <RefundBadge {...p} size="sm" />
                      </div>
                    </td>
                    <td className="px-4 py-4">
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
                    <td className="px-4 py-4">
                      {p.trackingNumber ? (
                        <div className="text-sm text-foreground flex items-start gap-1.5">
                          <Truck className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                          <div>
                            {p.carrier && (
                              <p className="text-foreground">{p.carrier}</p>
                            )}
                            {p.trackingLink ? (
                              <a
                                href={p.trackingLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-mono text-primary hover:text-primary/80 hover:underline inline-flex items-center gap-1"
                              >
                                {p.trackingNumber}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <p className="text-xs font-mono text-muted-foreground">
                                {p.trackingNumber}
                              </p>
                            )}
                            {p.deliveryType && (
                              <p className="text-xs text-muted-foreground">
                                {p.deliveryType} delivery
                              </p>
                            )}
                          </div>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <RowViewLink href={detailHref(p.id)} label={`View payment for order #${p.orderNumber}`} />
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
          <div className="px-4 md:px-6 py-4 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="limit" className="text-sm text-muted-foreground">
                Rows per page:
              </label>
              <input
                id="limit"
                type="number"
                min={1}
                defaultValue={limit}
                onBlur={(e) => {
                  const val = Number(e.target.value);
                  if (val > 0 && val !== limit) {
                    const params = new URLSearchParams(searchParams.toString());
                    params.set("limit", String(val));
                    params.delete("page");
                    router.push(`${ROUTE}?${params.toString()}`);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    (e.target as HTMLInputElement).blur();
                  }
                }}
                className="w-20 px-2 py-1 border border-border rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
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
            Your payments will appear here once you place an order
          </p>
        </div>
      )}
    </>
  );
};

const PaymentCard = ({ payment }: { payment: TUserPaymentRow }) => (
  <Link
    href={detailHref(payment.id)}
    className="block bg-card border border-border rounded-lg p-4 space-y-3 transition-all hover:border-primary/20 hover:shadow-md"
  >
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <span className="text-sm font-semibold text-foreground font-mono">
          {payment.orderNumber}
        </span>
      </div>
      <div className="flex flex-col items-end gap-1">
        <StatusBadge status={payment.status} />
        <RefundBadge {...payment} size="sm" />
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

    {payment.trackingNumber && (
      <div className="text-xs text-muted-foreground flex items-center gap-1.5">
        <Truck className="w-3.5 h-3.5 text-primary shrink-0" />
        {payment.carrier ? `${payment.carrier} · ` : ""}
        <span className="font-mono">{payment.trackingNumber}</span>
        {payment.deliveryType ? ` · ${payment.deliveryType}` : ""}
      </div>
    )}

    <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
        Paid {formatDateTime(payment.paidAt)}
      </span>
      <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary">
        View
        <ChevronRight className="w-3.5 h-3.5" />
      </span>
    </div>
  </Link>
);

const EmptyInline = () => (
  <div className="flex flex-col items-center justify-center py-8">
    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
      <Wallet className="w-8 h-8 text-muted-foreground" />
    </div>
    <p className="text-foreground font-medium mb-1">No payments found</p>
    <p className="text-muted-foreground text-sm">Try adjusting your filters</p>
  </div>
);

export default UserPaymentTable;