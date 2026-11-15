import StatCard from "@/components/Shared/UI/StatCard";
import type { TCustomerStats } from "@/services/user.service";
import { BadgeCheck, Ban, UserCheck, Users } from "lucide-react";

const pct = (part: number, whole: number) =>
  whole > 0 ? Math.round((part / whole) * 100) : 0;

/**
 * Headline numbers for the customers page. Customer accounts only (admins
 * are on the Team page); all figures come from current account data.
 */
const CustomerStats = ({ stats }: { stats: TCustomerStats }) => {
  const restricted = stats.suspended + stats.banned;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Total Customers"
        value={stats.total.toLocaleString("en-GB")}
        icon={Users}
        tone="primary"
        trend={stats.joinedLast30Days > 0 ? "up" : "flat"}
        note={
          stats.joinedLast30Days > 0
            ? `${stats.joinedLast30Days} joined in the last 30 days`
            : "None joined in the last 30 days"
        }
      />
      <StatCard
        label="Active"
        value={stats.active.toLocaleString("en-GB")}
        icon={UserCheck}
        tone="success"
        note={`${pct(stats.active, stats.total)}% of customers`}
      />
      <StatCard
        label="Suspended / Banned"
        value={restricted.toLocaleString("en-GB")}
        icon={Ban}
        tone={restricted > 0 ? "warning" : "muted"}
        note={`${stats.suspended} suspended · ${stats.banned} banned`}
      />
      <StatCard
        label="Verified Emails"
        value={stats.verified.toLocaleString("en-GB")}
        icon={BadgeCheck}
        tone="primary"
        info="Customers who have confirmed their email address. Unverified customers can't sign in until they do."
        note={`${pct(stats.verified, stats.total)}% of customers`}
      />
    </div>
  );
};

export default CustomerStats;
