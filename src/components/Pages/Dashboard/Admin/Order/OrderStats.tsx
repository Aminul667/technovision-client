import StatCard from "@/components/Shared/UI/StatCard";
import type { TOrderStats } from "@/services/order.service";
import { CircleCheck, PackageOpen, PoundSterling, Truck } from "lucide-react";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
});

/**
 * Headline numbers for the orders page. All figures come from current order
 * data; revenue uses the same rules as the admin dashboard.
 */
const OrderStats = ({ stats }: { stats: TOrderStats }) => {
  const completedShare =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="To Ship"
        value={stats.toShip.toLocaleString("en-GB")}
        icon={PackageOpen}
        tone={stats.toShip > 0 ? "warning" : "muted"}
        note={
          stats.toShip > 0
            ? "Paid and waiting to be shipped"
            : "Nothing waiting to ship"
        }
      />
      <StatCard
        label="Shipped"
        value={stats.shipped.toLocaleString("en-GB")}
        icon={Truck}
        tone="primary"
        note="On the way to customers"
      />
      <StatCard
        label="Completed"
        value={stats.completed.toLocaleString("en-GB")}
        icon={CircleCheck}
        tone="success"
        note={`${completedShare}% of all orders · ${stats.cancelled} cancelled · ${stats.refunded} refunded`}
      />
      <StatCard
        label="Revenue"
        value={gbp.format(stats.revenueAllTime)}
        icon={PoundSterling}
        tone="primary"
        info="Totals of paid, shipped and completed orders (same as the dashboard). Fully refunded orders are excluded; partial refunds aren't deducted. The 30-day figure is by payment date."
        trend={stats.revenueLast30Days > 0 ? "up" : "flat"}
        note={`${gbp.format(stats.revenueLast30Days)} in the last 30 days`}
      />
    </div>
  );
};

export default OrderStats;
