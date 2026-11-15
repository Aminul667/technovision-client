import StatCard from "@/components/Shared/UI/StatCard";
import type { TOfferStats } from "@/services/offer.service";
import { CalendarClock, CalendarX2, Percent, Tags } from "lucide-react";

const plural = (n: number, word: string) =>
  `${n.toLocaleString("en-GB")} ${word}${n === 1 ? "" : "s"}`;

/**
 * Headline numbers for the offers page. Variant counts follow the same rule
 * the shop uses to apply a discount: offer active, assignment started and
 * not ended.
 */
const OfferStats = ({ stats }: { stats: TOfferStats }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <StatCard
      label="Active Offers"
      value={stats.activeOffers.toLocaleString("en-GB")}
      icon={Tags}
      tone="primary"
      note={`${stats.inactiveOffers} inactive`}
    />
    <StatCard
      label="Discounted Now"
      value={stats.discountedNow.toLocaleString("en-GB")}
      icon={Percent}
      tone="success"
      info="Variants whose offer price applies right now: the offer is active and the assignment has started and not ended."
      note={`${stats.discountedNow === 1 ? "Variant" : "Variants"} selling at an offer price`}
    />
    <StatCard
      label="Starting Later"
      value={stats.startingLater.toLocaleString("en-GB")}
      icon={CalendarClock}
      tone="primary"
      note={`${plural(stats.startingLater, "variant")} with a future start date`}
    />
    <StatCard
      label="Ended"
      value={stats.ended.toLocaleString("en-GB")}
      icon={CalendarX2}
      tone="muted"
      note="Assignments past their end date"
    />
  </div>
);

export default OfferStats;
