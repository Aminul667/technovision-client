export const dynamic = "force-dynamic";

import { LayoutDashboard } from "lucide-react";
import { dashboardService } from "@/services/dashboard.service";
import UserStatCards from "@/components/Pages/Dashboard/User/Overview/UserStatCards";
import UserRecentOrders from "@/components/Pages/Dashboard/User/Overview/UserRecentOrders";
import UserNotifications from "@/components/Pages/Dashboard/User/Overview/UserNotifications";

const formatHeaderDate = (d: Date) =>
  d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const UserDashboard = async () => {
  const { data, error } = await dashboardService.getMe();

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

  const { stats, notifications, recentOrders } = data;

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
                My Dashboard
              </h1>
              <p className="text-sm text-muted-foreground sm:text-base">
                {formatHeaderDate(new Date())}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <UserStatCards stats={stats} />

      {/* Recent orders + notifications */}
      <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-3">
        <div className="flex xl:col-span-2">
          <UserRecentOrders orders={recentOrders} />
        </div>
        <UserNotifications notifications={notifications} />
      </div>
    </div>
  );
};

export default UserDashboard;