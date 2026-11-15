import StatCard from "@/components/Shared/UI/StatCard";
import type { TPromoStats } from "@/services/promo.service";
import { CalendarClock, CalendarX2, EyeOff, Radio } from "lucide-react";

/**
 * Headline numbers for the promos page. The four groups don't overlap, so
 * they always add up to the total number of promos.
 */
const PromoStats = ({ stats }: { stats: TPromoStats }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <StatCard
      label="Live Now"
      value={stats.live.toLocaleString("en-GB")}
      icon={Radio}
      tone="success"
      info="Active and within their start/end dates. Only featured ones appear in the shop."
      note={`${stats.liveFeatured} featured · shown in the shop`}
    />
    <StatCard
      label="Scheduled"
      value={stats.scheduled.toLocaleString("en-GB")}
      icon={CalendarClock}
      tone="primary"
      note="Active, starting later"
    />
    <StatCard
      label="Ended"
      value={stats.ended.toLocaleString("en-GB")}
      icon={CalendarX2}
      tone="muted"
      note="Past their end date"
    />
    <StatCard
      label="Inactive"
      value={stats.inactive.toLocaleString("en-GB")}
      icon={EyeOff}
      tone="muted"
      note={`Switched off · ${stats.total} promos in total`}
    />
  </div>
);

export default PromoStats;
