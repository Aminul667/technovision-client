export const dynamic = "force-dynamic";

import { LayoutDashboard } from "lucide-react";
import { dashboardService } from "@/services/dashboard.service";
import StatCards from "@/components/Pages/Dashboard/Admin/Overview/StatCards";
import SalesTrendChart from "@/components/Pages/Dashboard/Admin/Overview/SalesTrendChart";
import OrderStatusChart from "@/components/Pages/Dashboard/Admin/Overview/OrderStatusChart";
import SecondaryMetrics from "@/components/Pages/Dashboard/Admin/Overview/SecondaryMetrics";
import RecentOrdersCard from "@/components/Pages/Dashboard/Admin/Overview/RecentOrdersCard";
import TopProductsCard from "@/components/Pages/Dashboard/Admin/Overview/TopProductsCard";
import LowStockCard from "@/components/Pages/Dashboard/Admin/Overview/LowStockCard";
import NotificationsCard from "@/components/Pages/Dashboard/Admin/Overview/NotificationsCard";
import DateRangeFilter from "@/components/Pages/Dashboard/Admin/Overview/DateRangeFilter";
import RangeSummary from "@/components/Pages/Dashboard/Admin/Overview/RangeSummary";

const formatHeaderDate = (d: Date) =>
  d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

interface AdminDashboardPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const AdminDashboardPage = async ({ searchParams }: AdminDashboardPageProps) => {
  const params = await searchParams;
  const from = Array.isArray(params.from) ? params.from[0] : params.from;
  const to = Array.isArray(params.to) ? params.to[0] : params.to;

  const { data, error } = await dashboardService.getOverview({ from, to });

  if (error || !data) {
    const err = error as {
      message?: string;
      status?: number;
      statusText?: string;
      url?: string;
    } | null;
    return (
      <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-5 text-sm">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-destructive/20 text-destructive">
            {err?.status ?? "ERR"} {err?.statusText ?? ""}
          </span>
          <p className="text-destructive font-semibold">
            {err?.message ?? "Unable to load dashboard"}
          </p>
        </div>
        {err?.url && (
          <p className="mt-2 text-xs text-destructive">
            <span className="font-semibold">URL:</span>{" "}
            <span className="font-mono break-all">{err.url}</span>
          </p>
        )}
      </div>
    );
  }

  const {
    range,
    revenue,
    orders,
    customers,
    inventory,
    reviews,
    offers,
    notifications,
    salesTrend,
    recentOrders,
    topProducts,
    lowStockItems,
  } = data;

  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="overflow-hidden rounded-2xl border border-border bg-linear-to-r from-primary/5 via-background to-success/5">
        <div className="flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary shadow-sm">
              <LayoutDashboard className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                Dashboard Overview
              </h1>
              <p className="text-sm text-muted-foreground sm:text-base">
                {formatHeaderDate(new Date())}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <DateRangeFilter />
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-border bg-card px-4 py-2 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  All-Time Revenue
                </p>
                <p className="text-xl font-bold text-foreground">
                  {new Intl.NumberFormat("en-GB", {
                    style: "currency",
                    currency: "GBP",
                    maximumFractionDigits: 0,
                  }).format(revenue.allTime)}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card px-4 py-2 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Customers
                </p>
                <p className="text-xl font-bold text-foreground">
                  {customers.total.toLocaleString("en-GB")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <StatCards revenue={revenue} orders={orders} customers={customers} />

      {/* Secondary metrics strip — kept with the KPI cards so all the
          headline numbers sit together above the charts */}
      <SecondaryMetrics
        inventory={inventory}
        reviews={reviews}
        offers={offers}
        revenue={revenue}
      />

      {/* Selected date-range summary (only when a range is requested) */}
      {range && <RangeSummary range={range} />}

      {/* Sales trend + status */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SalesTrendChart
            data={salesTrend}
            last30DaysRevenue={revenue.last30Days}
            last30DaysOrders={orders.last30DaysCount}
          />
        </div>
        <OrderStatusChart orders={orders} />
      </div>

      {/* Recent orders + top products */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RecentOrdersCard orders={recentOrders} />
        <TopProductsCard products={topProducts} />
      </div>

      {/* Low stock + notifications */}
      <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-3">
        <div className="flex xl:col-span-2">
          <LowStockCard
            items={lowStockItems}
            threshold={inventory.lowStockThreshold}
            outOfStockCount={inventory.outOfStockCount}
          />
        </div>
        <NotificationsCard notifications={notifications} />
      </div>
    </div>
  );
};

export default AdminDashboardPage;