import { format } from "date-fns";
import {
  Coins,
  ShoppingBag,
  Receipt,
  UserPlus,
  Star,
} from "lucide-react";
import type {
  TDashboardRange,
  TDashboardOrderStatus,
} from "@/types/dashboard.type";
import SalesTrendChart from "./SalesTrendChart";
import TopProductsCard from "./TopProductsCard";

const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: n >= 1000 ? 0 : 2,
  }).format(n);

const num = (n: number) => n.toLocaleString("en-GB");

const STATUS_META: Record<
  TDashboardOrderStatus,
  { label: string; dot: string }
> = {
  PAID: { label: "Paid", dot: "bg-success" },
  SHIPPED: { label: "Shipped", dot: "bg-primary" },
  COMPLETED: { label: "Completed", dot: "bg-primary" },
  CANCELLED: { label: "Cancelled", dot: "bg-destructive" },
  REFUNDED: { label: "Refunded", dot: "bg-muted-foreground/60" },
};

const STATUS_ORDER: TDashboardOrderStatus[] = [
  "PAID",
  "SHIPPED",
  "COMPLETED",
  "CANCELLED",
  "REFUNDED",
];

const RangeSummary = ({ range }: { range: TDashboardRange }) => {
  const fromLabel = format(new Date(range.from), "d MMM yyyy");
  const toLabel = format(new Date(range.to), "d MMM yyyy");

  const periodSubtitle = `${fromLabel} – ${toLabel}`;

  const metrics = [
    {
      key: "revenue",
      label: "Revenue",
      value: gbp(range.revenue),
      icon: Coins,
      accent: "text-primary bg-primary/5",
    },
    {
      key: "orders",
      label: "Orders",
      value: num(range.ordersCount),
      icon: ShoppingBag,
      accent: "text-success bg-success/5",
    },
    {
      key: "aov",
      label: "Avg Order Value",
      value: gbp(range.averageOrderValue),
      icon: Receipt,
      accent: "text-primary bg-primary/5",
    },
    {
      key: "customers",
      label: "New Customers",
      value: num(range.newCustomers),
      icon: UserPlus,
      accent: "text-primary bg-primary/5",
    },
    {
      key: "ratings",
      label: "Reviews",
      value: num(range.ratingsCount),
      icon: Star,
      accent: "text-warning bg-warning/5",
    },
  ];

  return (
    <section className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
      {/* Section header */}
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Selected Period
          </h2>
          <p className="text-sm text-muted-foreground">{periodSubtitle}</p>
        </div>
        <span className="inline-flex w-max items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          Custom range
        </span>
      </div>

      {/* Summary metric cards */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.key}
              className="rounded-xl border border-border bg-card p-4 shadow-sm"
            >
              <div
                className={`mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg ${m.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {m.label}
              </p>
              <p className="mt-0.5 text-xl font-bold text-foreground">
                {m.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Orders by status */}
      <div className="mt-3 rounded-xl border border-border bg-card p-4 shadow-sm">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Orders by status
        </p>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3 lg:grid-cols-5">
          {STATUS_ORDER.map((status) => (
            <li key={status} className="flex items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className={`inline-block h-2 w-2 shrink-0 rounded-full ${STATUS_META[status].dot}`}
                />
                <span className="truncate text-muted-foreground">
                  {STATUS_META[status].label}
                </span>
              </span>
              <span className="font-semibold text-foreground">
                {range.ordersByStatus[status] ?? 0}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Trend + top products for the window */}
      <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesTrendChart
            data={range.salesTrend}
            title="Sales Trend"
            subtitle={`${periodSubtitle} · ${gbp(range.revenue)} · ${num(
              range.ordersCount,
            )} orders`}
          />
        </div>
        <TopProductsCard
          products={range.topProducts}
          subtitle="Top sellers in selected period"
        />
      </div>
    </section>
  );
};

export default RangeSummary;