import {
  ArrowDownRight,
  ArrowUpRight,
  PoundSterling,
  ShoppingBag,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import type {
  TDashboardCustomers,
  TDashboardOrders,
  TDashboardRevenue,
} from "@/types/dashboard.type";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);

const formatCount = (value: number) =>
  new Intl.NumberFormat("en-GB").format(value);

interface StatCardsProps {
  revenue: TDashboardRevenue;
  orders: TDashboardOrders;
  customers: TDashboardCustomers;
}

const StatCards = ({ revenue, orders, customers }: StatCardsProps) => {
  const pctIsUp = revenue.todayChangePct >= 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {/* Revenue today */}
      <div className="group relative overflow-hidden rounded-2xl bg-linear-to-br from-primary to-primary p-5 text-white shadow-sm transition hover:shadow-md">
        <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/80">
              Revenue Today
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {formatCurrency(revenue.today)}
            </p>
          </div>
          <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur-sm">
            <PoundSterling className="h-5 w-5" />
          </div>
        </div>
        <div className="relative mt-4 flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
              pctIsUp
                ? "bg-success/5 text-success"
                : "bg-destructive/5 text-destructive"
            }`}
          >
            {pctIsUp ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {Math.abs(revenue.todayChangePct).toFixed(1)}%
          </span>
          <span className="text-xs text-primary-foreground/80">
            vs yesterday · {formatCurrency(revenue.yesterday)}
          </span>
        </div>
      </div>

      {/* Orders today */}
      <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/20 hover:shadow-md">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Orders Today
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              {formatCount(orders.todayCount)}
            </p>
          </div>
          <div className="rounded-xl bg-primary/5 p-2.5 ring-1 ring-primary/10">
            <ShoppingBag className="h-5 w-5 text-primary" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/5 px-2 py-0.5 font-semibold text-primary ring-1 ring-primary/10">
            <Truck className="h-3 w-3" />
            {formatCount(orders.pendingFulfillmentCount)} to ship
          </span>
          <span>· {formatCount(orders.last7DaysCount)} last 7d</span>
        </div>
      </div>

      {/* New customers */}
      <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-success/20 hover:shadow-md">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              New Customers
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              {formatCount(customers.newToday)}
            </p>
          </div>
          <div className="rounded-xl bg-success/5 p-2.5 ring-1 ring-success/10">
            <Users className="h-5 w-5 text-success" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">
            {formatCount(customers.newLast7Days)}
          </span>
          last 7d
          <span className="text-muted-foreground/60">·</span>
          <span className="font-semibold text-foreground">
            {formatCount(customers.newLast30Days)}
          </span>
          last 30d
        </div>
      </div>

      {/* AOV */}
      <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/20 hover:shadow-md">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Avg Order Value
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
              {formatCurrency(orders.averageOrderValue30d)}
            </p>
          </div>
          <div className="rounded-xl bg-primary/5 p-2.5 ring-1 ring-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <span>30-day average across</span>
          <span className="font-semibold text-foreground">
            {formatCount(orders.last30DaysCount)} orders
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatCards;