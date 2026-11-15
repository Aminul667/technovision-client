import {
  AlertTriangle,
  Boxes,
  PackageCheck,
  PoundSterling,
  Star,
  Tag,
} from "lucide-react";
import type {
  TDashboardInventory,
  TDashboardOffers,
  TDashboardReviews,
  TDashboardRevenue,
} from "@/types/dashboard.type";

const gbpCompact = (n: number) =>
  n >= 1000
    ? `£${(n / 1000).toFixed(1)}k`
    : new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GBP",
        maximumFractionDigits: 2,
      }).format(n);

interface SecondaryMetricsProps {
  inventory: TDashboardInventory;
  reviews: TDashboardReviews;
  offers: TDashboardOffers;
  revenue: TDashboardRevenue;
}

const SecondaryMetrics = ({
  inventory,
  reviews,
  offers,
  revenue,
}: SecondaryMetricsProps) => {
  const items: {
    key: string;
    icon: React.ElementType;
    iconBg: string;
    iconColor: string;
    label: string;
    value: string;
    detail: React.ReactNode;
  }[] = [
    {
      key: "all-time",
      icon: PoundSterling,
      iconBg: "bg-primary/5 ring-primary/10",
      iconColor: "text-primary",
      label: "All-Time Revenue",
      value: gbpCompact(revenue.allTime),
      detail: (
        <>
          <span className="font-semibold text-foreground">
            {gbpCompact(revenue.last30Days)}
          </span>{" "}
          last 30d
        </>
      ),
    },
    {
      key: "inventory",
      icon: Boxes,
      iconBg: "bg-primary/5 ring-primary/10",
      iconColor: "text-primary",
      label: "Inventory",
      value: `${inventory.totalActiveProducts}/${inventory.totalProducts}`,
      detail: (
        <>
          <span className="font-semibold text-foreground">
            {inventory.totalVariants}
          </span>{" "}
          variants active
        </>
      ),
    },
    {
      key: "low-stock",
      icon: AlertTriangle,
      iconBg: "bg-warning/5 ring-warning/10",
      iconColor: "text-warning",
      label: "Low Stock",
      value: `${inventory.lowStockCount}`,
      detail: (
        <>
          <span className="font-semibold text-destructive">
            {inventory.outOfStockCount}
          </span>{" "}
          out of stock · ≤{inventory.lowStockThreshold}
        </>
      ),
    },
    {
      key: "reviews",
      icon: Star,
      iconBg: "bg-warning/5 ring-warning/10",
      iconColor: "text-warning",
      label: "Avg Rating",
      value: reviews.averageRating.toFixed(2),
      detail: (
        <>
          <span className="font-semibold text-foreground">{reviews.total}</span>{" "}
          reviews ·{" "}
          <span className="font-semibold text-foreground">
            +{reviews.last7DaysCount}
          </span>{" "}
          this week
        </>
      ),
    },
    {
      key: "offers",
      icon: Tag,
      iconBg: "bg-success/5 ring-success/10",
      iconColor: "text-success",
      label: "Active Offers",
      value: `${offers.activeCount}`,
      detail: "Live promotional campaigns",
    },
    {
      key: "refunds",
      icon: PackageCheck,
      iconBg: "bg-destructive/5 ring-destructive/10",
      iconColor: "text-destructive",
      label: "Refunded (30d)",
      value: gbpCompact(revenue.refundedLast30Days),
      detail: "Returned to customers",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.key}
            className="rounded-xl border border-border bg-card p-4 shadow-sm transition hover:border-border hover:shadow-md"
          >
            <div className="flex items-center gap-2">
              <div className={`rounded-lg p-1.5 ring-1 ${item.iconBg}`}>
                <Icon className={`h-3.5 w-3.5 ${item.iconColor}`} />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {item.label}
              </p>
            </div>
            <p className="mt-2 text-2xl font-bold text-foreground">
              {item.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
          </div>
        );
      })}
    </div>
  );
};

export default SecondaryMetrics;