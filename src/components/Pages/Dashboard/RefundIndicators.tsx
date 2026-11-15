import { TOrderStatus } from "@/types/order.type";

// Shared refund indicators for order + payment screens (admin and customer),
// so a refund looks the same wherever the money is shown.

type RefundState = {
  total: number;
  refundedAmount: number;
  status: TOrderStatus;
};

/**
 * Partial refund = some money returned but the order isn't fully refunded.
 * A full refund already shows as the "Refunded" status badge, so we don't
 * add a second badge for it.
 */
export const isPartiallyRefunded = ({ refundedAmount, status }: RefundState) =>
  refundedAmount > 0 && status !== "REFUNDED";

const gbp = (amount: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(
    amount,
  );

export const PartiallyRefundedBadge = ({
  size = "md",
}: {
  size?: "sm" | "md";
}) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full font-semibold bg-warning/10 text-warning ring-1 ring-warning/20 whitespace-nowrap ${
      size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
    }`}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-warning" />
    Partially refunded
  </span>
);

/** Renders the badge only when the order is partially refunded. */
export const RefundBadge = (props: RefundState & { size?: "sm" | "md" }) =>
  isPartiallyRefunded(props) ? <PartiallyRefundedBadge size={props.size} /> : null;

/**
 * "− £400.00 refunded · Net £2,000.00" — shown under a total whenever any
 * money has been refunded (partial or full).
 */
export const RefundSummaryLine = ({
  total,
  refundedAmount,
  className = "",
}: {
  total: number;
  refundedAmount: number;
  className?: string;
}) => {
  if (refundedAmount <= 0) return null;
  const net = Math.max(0, total - refundedAmount);
  return (
    <p className={`text-xs font-medium ${className}`}>
      <span className="text-destructive">− {gbp(refundedAmount)} refunded</span>
      <span className="text-muted-foreground"> · Net {gbp(net)}</span>
    </p>
  );
};
