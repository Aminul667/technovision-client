import { TRUST_BADGES } from "@/constants/trustBadges";

// Light-themed counterpart of the footer's trust band, shown right below the hero.
const TrustStrip = () => {
  return (
    <section aria-label="Why shop with us" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-[1170px] grid-cols-2 gap-6 px-4 py-6 sm:px-6 md:grid-cols-4">
        {TRUST_BADGES.map(({ icon: Icon, title, subtitle }) => (
          <div key={title} className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Icon className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustStrip;