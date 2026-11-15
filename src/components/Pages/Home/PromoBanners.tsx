import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { promoService } from "@/services/promo.service";
import { TPromoProps } from "@/types";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const formatOffer = (promo: TPromoProps) =>
  promo.type === "PERCENT"
    ? `Up to ${promo.value}% OFF`
    : `Up to £${promo.value % 1 === 0 ? promo.value : promo.value.toFixed(2)} OFF`;

const formatEndsAt = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

const formatDescription = (promo: TPromoProps) => {
  const endsAt = formatEndsAt(promo.endsAt);
  return endsAt
    ? `On selected gadgets. Offer ends ${endsAt}.`
    : "On selected gadgets for a limited time.";
};

const PromoCta = ({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) => {
  const isInternal = href.startsWith("/");

  return (
    <Button
      asChild
      className={cn(
        "group mt-6 h-11 rounded-full px-6 text-sm font-semibold shadow-md transition-all hover:shadow-lg cursor-pointer",
        className,
      )}
    >
      {isInternal ? (
        <Link href={href}>{children}</Link>
      ) : (
        <a href={href}>{children}</a>
      )}
    </Button>
  );
};

const PromoBannerCard = ({
  promo,
  variant,
  fullWidth,
}: {
  promo: TPromoProps;
  variant: "gradient" | "light";
  fullWidth: boolean;
}) => {
  const href = promo.actionUrl || "/products";
  const isGradient = variant === "gradient";

  return (
    <div
      className={cn(
        "relative flex min-h-[230px] items-center overflow-hidden rounded-2xl p-7 sm:min-h-[250px] sm:p-9",
        isGradient
          ? "bg-linear-to-br from-primary to-primary/70"
          : "bg-linear-to-br from-muted to-muted/50 ring-1 ring-border",
        fullWidth && "lg:col-span-2",
      )}
    >
      {/* decorative dots */}
      {isGradient && (
        <div className="pointer-events-none absolute right-6 top-6 h-24 w-24 bg-[radial-gradient(rgba(255,255,255,0.45)_1.5px,transparent_1.5px)] bg-[length:14px_14px] opacity-60" />
      )}

      {/* Text */}
      <div className="relative z-10 max-w-[56%]">
        <p
          className={cn(
            "text-sm font-medium",
            isGradient ? "text-white/90" : "font-semibold text-primary",
          )}
        >
          {promo.title}
        </p>
        <h3
          className={cn(
            "mt-2 text-3xl font-bold leading-tight sm:text-4xl",
            isGradient ? "text-white" : "text-foreground",
          )}
        >
          {formatOffer(promo)}
        </h3>
        <p
          className={cn(
            "mt-1.5 text-sm sm:text-base",
            isGradient ? "text-white/90" : "text-muted-foreground",
          )}
        >
          {formatDescription(promo)}
        </p>

        <PromoCta
          href={href}
          className={
            isGradient
              ? "bg-background text-foreground hover:bg-muted"
              : "bg-primary text-white hover:bg-primary/90"
          }
        >
          Shop Deals
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </PromoCta>
      </div>

      {/* Icon zone */}
      <div className="absolute inset-y-0 right-4 flex w-[44%] items-center justify-end sm:right-6">
        <img
          src={promo.icon}
          alt={promo.title}
          draggable={false}
          className="h-36 w-auto object-contain drop-shadow-2xl sm:h-44"
        />
      </div>
    </div>
  );
};

const PromoBanners = async () => {
  const { data, error } = await promoService.getFeaturedPromos();
  const promos: TPromoProps[] = data?.data ?? [];

  if (error || promos.length === 0) {
    return null;
  }

  // The backend returns featured promos newest-first (max two).
  const featuredPromos = promos.slice(0, 2);

  return (
    <section className="py-6 sm:py-8 px-4 sm:px-6">
      <div className="mx-auto grid max-w-[1170px] grid-cols-1 gap-6 lg:grid-cols-2">
        {featuredPromos.map((promo, index) => (
          <PromoBannerCard
            key={promo.id}
            promo={promo}
            variant={index === 0 ? "gradient" : "light"}
            fullWidth={featuredPromos.length === 1}
          />
        ))}
      </div>
    </section>
  );
};

export default PromoBanners;