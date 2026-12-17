import { Info, Scale, ShieldCheck, Wrench } from "lucide-react";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import Faq from "@/components/Shared/UI/Faq";
import {
  H2,
  createPolicyProse,
  type InlineLink,
} from "@/components/Shared/UI/policyProse";
import { warrantyFaqs } from "@/constants/content/faq";
import {
  accessories,
  agreedSpec,
  burdenOfProof,
  burdenOfProofTitle,
  claimReady,
  claimReadyIntro,
  claimRemoval,
  contactIntro,
  covers,
  deviceCondition,
  faqIntro,
  heroPara,
  heroTitle,
  howItWorksIntro,
  howItWorksNote,
  howToClaimIntro,
  notCovered,
  notCoveredIntro,
  refundRights,
  refundRightsTitle,
  returnPostage,
  warrantyContactRows,
  warrantySteps,
} from "@/constants/content/warranty";

export const metadata: Metadata = {
  title: "Warranty",
  description:
    "Every refurbished device comes with a free 6 month Seller Service Warranty. What it covers, what it doesn't, how repair-or-replace works, and how to make a claim.",
};

const INLINE_LINKS: InlineLink[] = [
  {
    token: "Returns, Refunds and Cancellation Policy",
    href: "/returns-refunds-cancellation",
    internal: true,
  },
  {
    token: "support@technovision.example",
    href: "mailto:support@technovision.example",
  },
];

const { Para, Prose, Bullets } = createPolicyProse(INLINE_LINKS);

const WarrantyPage = () => {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/10 via-primary/5 to-background">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck className="size-7" />
          </span>
          <h1 className="mt-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {heroTitle}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {heroPara}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="space-y-12">
          {/* Your Refund Rights Come First */}
          <div className="rounded-xl border border-border bg-muted/40 p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <Info className="size-5 shrink-0 text-primary" />
              <h2 className="text-base font-semibold text-foreground">
                {refundRightsTitle}
              </h2>
            </div>
            <Prose paragraphs={refundRights} className="mt-3" />
          </div>

          {/* What Our Warranty Covers */}
          <section>
            <H2>What Our Warranty Covers</H2>
            <Prose paragraphs={covers} className="mt-4" />
          </section>

          {/* What Our Warranty Does Not Cover */}
          <section>
            <H2>What Our Warranty Does Not Cover</H2>
            <Para className="mt-4">{notCoveredIntro}</Para>
            <Bullets items={notCovered} className="mt-4" />
          </section>

          {/* Device Condition and Warranty Claims */}
          <section>
            <H2>Device Condition and Warranty Claims</H2>
            <Prose paragraphs={deviceCondition} className="mt-4" />
          </section>

          {/* How Our Warranty Works */}
          <section>
            <H2>How Our Warranty Works</H2>
            <Para className="mt-4">{howItWorksIntro}</Para>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {warrantySteps.map(({ step, title, text }) => (
                <div
                  key={step}
                  className="rounded-xl border border-border bg-card p-5 shadow-sm"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    <Wrench className="size-3.5" />
                    {step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {text}
                  </p>
                </div>
              ))}
            </div>
            <Para className="mt-5">{howItWorksNote}</Para>
          </section>

          {/* Burden of Proof */}
          <section>
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <Scale className="size-5 shrink-0 text-primary" />
                <h2 className="text-base font-semibold text-foreground">
                  {burdenOfProofTitle}
                </h2>
              </div>
              <Para className="mt-3">{burdenOfProof}</Para>
            </div>
          </section>

          {/* Agreed Specification Changes */}
          <section>
            <H2>Agreed Specification Changes</H2>
            <Prose paragraphs={agreedSpec} className="mt-4" />
          </section>

          {/* Faulty Accessories */}
          <section>
            <H2>Faulty Accessories</H2>
            <Prose paragraphs={accessories} className="mt-4" />
          </section>

          {/* How to Make a Warranty Claim */}
          <section>
            <H2>How to Make a Warranty Claim</H2>
            <Para className="mt-4">{howToClaimIntro}</Para>
            <Para className="mt-3">{claimReadyIntro}</Para>
            <Bullets items={claimReady} className="mt-3" />
            <Para className="mt-4">{claimRemoval}</Para>
          </section>

          {/* Return Postage for Warranty Claims */}
          <section>
            <H2>Return Postage for Warranty Claims</H2>
            <Para className="mt-4">{returnPostage}</Para>
          </section>

          {/* Contact */}
          <section>
            <H2>Contact Us About a Warranty Claim</H2>
            <Para className="mt-4">{contactIntro}</Para>
            <p className="mt-6 text-sm font-semibold text-foreground">
              Contact Techno Vision
            </p>
            <ContactList
              rows={warrantyContactRows}
              variant="cards"
              className="mt-4 max-w-md"
            />
          </section>

          {/* FAQ */}
          <section>
            <H2>Frequently Asked Questions</H2>
            <Para className="mt-4">{faqIntro}</Para>
            <Faq items={warrantyFaqs} className="mt-6" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default WarrantyPage;