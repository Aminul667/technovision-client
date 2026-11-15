"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { TDashboardSalesTrendPoint } from "@/types/dashboard.type";

type Metric = "revenue" | "orders";

interface SalesTrendChartProps {
  data: TDashboardSalesTrendPoint[];
  last30DaysRevenue?: number;
  last30DaysOrders?: number;
  title?: string;
  subtitle?: string;
}

const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: n >= 1000 ? 0 : 2,
  }).format(n);

const formatShortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });

const formatFullDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

type TooltipPayload = {
  payload?: TDashboardSalesTrendPoint;
};

const ChartTooltip = ({
  active,
  payload,
  metric,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
  metric: Metric;
}) => {
  if (!active || !payload?.length || !payload[0]?.payload) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2 text-sm shadow-lg">
      <p className="font-semibold text-foreground">{formatFullDate(point.date)}</p>
      <div className="mt-1 flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-muted-foreground">Revenue</span>
          <span className="font-semibold text-foreground">
            {gbp(point.revenue)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-success" />
          <span className="text-muted-foreground">Orders</span>
          <span className="font-semibold text-foreground">{point.orders}</span>
        </div>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {metric === "revenue" ? "Showing revenue" : "Showing orders"}
      </p>
    </div>
  );
};

const SalesTrendChart = ({
  data,
  last30DaysRevenue,
  last30DaysOrders,
  title = "Sales Trend",
  subtitle,
}: SalesTrendChartProps) => {
  const [metric, setMetric] = useState<Metric>("revenue");

  const resolvedSubtitle =
    subtitle ??
    `Last 30 days · ${gbp(last30DaysRevenue ?? 0)} · ${(
      last30DaysOrders ?? 0
    ).toLocaleString("en-GB")} orders`;

  const peak = useMemo(() => {
    if (!data.length) return null;
    return data.reduce((max, p) => (p[metric] > max[metric] ? p : max), data[0]);
  }, [data, metric]);

  const isRevenue = metric === "revenue";
  const colorStart = isRevenue ? "var(--chart-1)" : "var(--chart-2)";
  const colorEnd = colorStart;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{resolvedSubtitle}</p>
        </div>
        <div className="inline-flex items-center rounded-lg border border-border bg-muted/50 p-0.5 text-sm font-medium">
          <button
            type="button"
            onClick={() => setMetric("revenue")}
            className={`cursor-pointer rounded-md px-3 py-1.5 transition ${
              metric === "revenue"
                ? "bg-card text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Revenue
          </button>
          <button
            type="button"
            onClick={() => setMetric("orders")}
            className={`cursor-pointer rounded-md px-3 py-1.5 transition ${
              metric === "orders"
                ? "bg-card text-success shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Orders
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="px-2 pb-3 pt-5 sm:px-4">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <defs>
                <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colorStart} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={colorStart} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="date"
                tickFormatter={formatShortDate}
                stroke="var(--muted-foreground)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                minTickGap={24}
              />
              <YAxis
                stroke="var(--muted-foreground)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={56}
                tickFormatter={(v: number) =>
                  isRevenue
                    ? v >= 1000
                      ? `£${(v / 1000).toFixed(1)}k`
                      : `£${v}`
                    : `${v}`
                }
              />
              <Tooltip
                content={<ChartTooltip metric={metric} />}
                cursor={{ stroke: "var(--muted-foreground)", strokeDasharray: "3 3" }}
              />
              <Area
                type="monotone"
                dataKey={metric}
                stroke={colorEnd}
                strokeWidth={2.5}
                fill="url(#salesFill)"
                activeDot={{
                  r: 5,
                  stroke: "var(--card)",
                  strokeWidth: 2,
                  fill: colorEnd,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {peak && (
        <div className="border-t border-border bg-muted/50 px-5 py-3 text-xs text-muted-foreground sm:px-6">
          Peak{" "}
          <span className="font-semibold text-foreground">
            {isRevenue ? gbp(peak.revenue) : `${peak.orders} orders`}
          </span>{" "}
          on{" "}
          <span className="font-semibold text-foreground">
            {formatFullDate(peak.date)}
          </span>
        </div>
      )}
    </div>
  );
};

export default SalesTrendChart;