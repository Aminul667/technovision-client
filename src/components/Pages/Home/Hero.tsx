import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroSlider from "./HeroSlider";

const Hero = () => {
  return (
    <section className="relative isolate flex items-center overflow-hidden bg-background min-h-[560px] lg:min-h-[680px]">
      {/* Light minimal background */}
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-primary/5 via-background to-background" />
      <div className="absolute -z-10 right-[-8rem] top-1/2 h-[44rem] w-[44rem] -translate-y-1/2 rounded-full bg-primary/20 blur-[140px]" />

      {/* Content */}
      <div className="relative w-full max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-8">
          <div className="mx-auto max-w-xl py-14 text-center lg:mx-0 lg:py-24 lg:text-left">
            <span className="animate-hero-rise inline-block text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              New Arrivals · Top Brands
            </span>

            <h1 className="animate-hero-rise [animation-delay:0.1s] mt-5 font-bold tracking-tight text-foreground text-[2.75rem] leading-[1.05] sm:text-5xl lg:text-[4.25rem]">
              The Latest Tech,
              <br />
              <span className="text-primary">Delivered to You.</span>
            </h1>

            <p className="animate-hero-rise [animation-delay:0.2s] mt-6 text-lg leading-relaxed text-muted-foreground max-w-md mx-auto lg:mx-0">
              Shop expertly refurbished smartphones, headphones, laptops and
              smart devices from top brands, with free shipping and easy
              returns on every order.
            </p>

            <div className="animate-hero-rise [animation-delay:0.3s] mt-9 flex justify-center lg:justify-start">
              <Button
                asChild
                className="group h-11 min-w-64 justify-center rounded-full bg-primary px-8 text-base font-semibold text-white shadow-lg shadow-primary/15 transition-all duration-200 hover:bg-primary/90 hover:shadow-xl cursor-pointer"
              >
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Product: right column (desktop) */}
          <div className="hidden items-center justify-end lg:flex">
            <HeroSlider
              width={860}
              height={720}
              className="w-full animate-hero-float"
              imgClassName="h-auto w-full object-contain object-right drop-shadow-[0_30px_70px_color-mix(in_oklab,var(--primary)_25%,transparent)]"
            />
          </div>
        </div>

        {/* Product: stacked below copy on mobile */}
        <div className="lg:hidden -mt-2 pb-12">
          <HeroSlider
            width={560}
            height={480}
            className="mx-auto w-full max-w-md"
            imgClassName="mx-auto h-auto w-full object-contain drop-shadow-[0_25px_50px_color-mix(in_oklab,var(--primary)_25%,transparent)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
