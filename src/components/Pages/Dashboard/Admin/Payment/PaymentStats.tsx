import StatCard from "@/components/Shared/UI/StatCard";
import type { TPaymentStats } from "@/services/order.service";
import { CalendarClock, Landmark, RotateCcw, Wallet } from "lucide-react";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
});

const plural = (n: number, word: string) =>
  `${n.toLocaleString("en-GB")} ${word}${n === 1 ? "" : "s"}`;

/**
 * Headline numbers for the payments page. Same scope as the payments list:
 * every order that has been paid, whatever its status is now.
 */
const PaymentStats = ({ stats }: { stats: TPaymentStats }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <StatCard
      label="Collected"
      value={gbp.format(stats.collected)}
      icon={Wallet}
      tone="primary"
      info="Total of every successful payment, before refunds."
      note={`From ${plural(stats.paidOrders, "paid order")}`}
    />
    <StatCard
      label="Refunded"
      value={gbp.format(stats.refunded)}
      icon={RotateCcw}
      tone={stats.refunded > 0 ? "warning" : "muted"}
      info="Total refunded back to customers, including partial refunds."
      note={
        stats.refundedOrders > 0
          ? `Across ${plural(stats.refundedOrders, "order")}`
          : "No refunds"
      }
    />
    <StatCard
      label="Net Collected"
      value={gbp.format(stats.net)}
      icon={Landmark}
      tone="success"
      info="Collected minus refunded. This differs from 'Revenue' on the Orders page, which leaves out fully refunded orders but doesn't deduct partial refunds."
      note="Collected minus refunds"
    />
    <StatCard
      label="Last 30 Days"
      value={gbp.format(stats.collectedLast30Days)}
      icon={CalendarClock}
      tone="primary"
      info="Payments received in the last 30 days, by payment date, before refunds."
      trend={stats.paidOrdersLast30Days > 0 ? "up" : "flat"}
      note={plural(stats.paidOrdersLast30Days, "payment")}
    />
  </div>
);

export default PaymentStats;
