"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import type {
  TDashboardOrders,
  TDashboardOrderStatus,
} from "@/types/dashboard.type";

const STATUS_META: Record<
  TDashboardOrderStatus,
  { label: string; color: string; dot: string }
> = {
  PAID: { label: "Paid", color: "var(--chart-2)", dot: "bg-chart-2" },
  SHIPPED: { label: "Shipped", color: "var(--chart-1)", dot: "bg-chart-1" },
  COMPLETED: { label: "Completed", color: "var(--chart-4)", dot: "bg-chart-4" },
  CANCELLED: { label: "Cancelled", color: "var(--chart-5)", dot: "bg-chart-5" },
  REFUNDED: {
    label: "Refunded",
    color: "var(--muted-foreground)",
    dot: "bg-muted-foreground/60",
  },
};

const ORDER: TDashboardOrderStatus[] = [
  "PAID",
  "SHIPPED",
  "COMPLETED",
  "CANCELLED",
  "REFUNDED",
];

interface OrderStatusChartProps {
  orders: TDashboardOrders;
}

const OrderStatusChart = ({ orders }: OrderStatusChartProps) => {
  const entries = ORDER.map((status) => ({
    status,
    label: STATUS_META[status].label,
    color: STATUS_META[status].color,
    value: orders.byStatus[status] ?? 0,
  }));

  const total = entries.reduce((acc, e) => acc + e.value, 0);
  const completed = orders.byStatus.COMPLETED ?? 0;
  const completionRate = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="border-b border-border p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-foreground">Order Status</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {total.toLocaleString("en-GB")} orders by current state
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 p-5 sm:p-6">
        <div className="relative mx-auto h-44 w-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={entries}
                dataKey="value"
                nameKey="label"
                innerRadius={56}
                outerRadius={84}
                paddingAngle={2}
                stroke="var(--card)"
                strokeWidth={2}
              >
                {entries.map((e) => (
                  <Cell key={e.status} fill={e.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-2xl font-bold text-foreground">
              {completionRate.toFixed(0)}%
            </p>
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Completed
            </p>
          </div>
        </div>

        <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
          {entries.map((e) => (
            <li
              key={e.status}
              className="flex items-center justify-between gap-2"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className={`inline-block h-2 w-2 shrink-0 rounded-full ${STATUS_META[e.status].dot}`}
                />
                <span className="truncate text-muted-foreground">{e.label}</span>
              </span>
              <span className="font-semibold text-foreground">{e.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default OrderStatusChart;