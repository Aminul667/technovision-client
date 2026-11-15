import { Apple, BadgeCheck, CheckCircle2, Clock, Headset, MapPin } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/constants/contact";
import {
  GRADE_TONES,
  aboutContactRows,
  aboutHeroParagraphs,
  aboutHours,
  expectations,
  heroBadges,
  ourStory,
  whatWeSell,
  whatWeSellIntro,
  whoWeAre,
  whyRefurbished,
} from "@/constants/content/about";
import { productConditionOptions } from "@/constants/productCondition";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Techno Vision is a UK-registered refurbished electronics retailer specialising in Apple products and a wide range of refurbished technology. Trusted since 2019.",
};

const AboutPage = () => {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/10 via-primary/5 to-background">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            <BadgeCheck className="size-3.5" />
            Trusted Since 2019
          </span>
          <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Premium Refurbished Technology.
            <br className="hidden sm:block" /> Real Savings.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {aboutHeroParagraphs[0]}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
            {aboutHeroParagraphs[1]}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {heroBadges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Icon className="size-4 text-primary" />
                {label}
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/products">Browse Products</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/product-condition-guide">Condition Guide</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-16 px-4 py-16 sm:px-6 lg:py-20">
        {/* Who We Are + Our Story */}
        <section className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Who We Are</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {whoWeAre}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Our Story</h2>
            {ourStory.map((p) => (
              <p
                key={p}
                className="mt-4 text-sm leading-relaxed text-muted-foreground"
              >
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Why Refurbished Makes Sense */}
        <section>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Why Refurbished Makes Sense
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-primary/60" />
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyRefurbished.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-primary/40"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* What We Sell */}
        <section className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Apple className="size-6" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-foreground">
                What We Sell
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {whatWeSellIntro}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Every product listed on our website is accurately graded and
                honestly described.{" "}
                <Link
                  href="/product-condition-guide"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Visit our Product Condition Guide
                </Link>{" "}
                to understand exactly what each grade means before you buy.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {whatWeSell.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground shadow-sm"
                >
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What You Can Expect */}
        <section>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              What You Can Expect From Us
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-primary/60" />
          </div>
          <ul className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
            {expectations.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground shadow-sm transition-colors hover:border-primary/40"
              >
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Our Grading System */}
        <section>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Our Grading System
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-primary/60" />
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              We operate a transparent six-tier condition grading system applied
              consistently across all our refurbished devices. Every product
              listing tells you exactly what to expect from the cosmetic
              appearance of your device before you buy.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productConditionOptions.map((option, index) => (
              <div
                key={option.value}
                className="relative overflow-hidden rounded-xl border border-border bg-card p-5 pl-6 shadow-sm transition-colors hover:border-primary/40"
              >
                <span
                  aria-hidden
                  className={`absolute inset-y-0 left-0 w-1.5 ${
                    GRADE_TONES[index] ?? "bg-muted-foreground"
                  }`}
                />
                <div className="flex items-center gap-2.5">
                  <span
                    className={`size-3 shrink-0 rounded-full ${
                      GRADE_TONES[index] ?? "bg-muted-foreground"
                    }`}
                  />
                  <h3 className="text-base font-semibold text-foreground">
                    {option.label}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {option.description.split("\n")[0]}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Button asChild variant="outline">
              <Link href="/product-condition-guide">Read the full Condition Guide</Link>
            </Button>
          </div>
        </section>

        {/* Get in Touch */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Get in Touch
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                If you have a question before you buy, want advice on which
                refurbished device is right for you, or just want to know more
                about us, we would love to hear from you.
              </p>

              <ContactList rows={aboutContactRows} variant="cards" className="mt-6" />
            </div>

            <div className="space-y-5 lg:border-l lg:border-border lg:pl-12">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Hours</p>
                  {aboutHours.map((line) => (
                    <p key={line} className="mt-1 text-sm text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {CONTACT.address.lines.map((line, i) => (
                      <span key={line}>
                        {i > 0 ? <br /> : null}
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Headset className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Customer Support
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Real support from our UK-based team. No call centres, no
                    runaround.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company / legal line */}
        <section className="border-t border-border pt-8">
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            {CONTACT.company.name} &nbsp;|&nbsp; {CONTACT.company.registration}{" "}
            &nbsp;|&nbsp; {CONTACT.company.vat}
            <br />
            123 Example Street, London, England, EC1A 1AA
            <span className="hidden sm:inline"> &nbsp;|&nbsp; </span>
            <br className="sm:hidden" />
            <a href={CONTACT.email.href} className="hover:text-foreground">
              {CONTACT.email.value}
            </a>
            <span> &nbsp;|&nbsp; </span>
            <a href={CONTACT.website.href} className="hover:text-foreground">
              localhost:3000
            </a>
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;