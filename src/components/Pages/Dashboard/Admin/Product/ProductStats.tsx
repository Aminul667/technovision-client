import StatCard from "@/components/Shared/UI/StatCard";
import type { TProductStats } from "@/services/product.service";
import { Box, CircleCheck, Coins, EyeOff } from "lucide-react";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
});

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * Headline numbers for the products page. Every figure comes straight from the
 * current database state — no estimated "vs last period" comparisons.
 */
const ProductStats = ({ stats }: { stats: TProductStats }) => {
  const activeShare =
    stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Products"
        value={stats.total.toLocaleString("en-GB")}
        icon={Box}
        tone="primary"
        trend={stats.addedLast30Days > 0 ? "up" : "flat"}
        note={
          stats.addedLast30Days > 0
            ? `${stats.addedLast30Days} added in the last 30 days`
            : "None added in the last 30 days"
        }
      />
      <StatCard
        label="Active Products"
        value={stats.active.toLocaleString("en-GB")}
        icon={CircleCheck}
        tone="success"
        note={`${activeShare}% of all products · visible in the shop`}
      />
      <StatCard
        label="Inactive Products"
        value={stats.inactive.toLocaleString("en-GB")}
        icon={EyeOff}
        tone="muted"
        note="Hidden from the shop"
      />
      <StatCard
        label="Inventory Value"
        value={gbp.format(stats.inventoryValue)}
        icon={Coins}
        tone="primary"
        info="Sum of price × stock for every variant, across all products (active and inactive). Uses regular prices, not offer prices."
        note={`${plural(stats.unitsInStock, "unit")} in stock`}
      />
    </div>
  );
};

export default ProductStats;
