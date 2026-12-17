import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import Faq from "@/components/Shared/UI/Faq";
import PolicyTable from "@/components/Shared/UI/PolicyTable";
import {
  H2,
  createPolicyProse,
  type InlineLink,
} from "@/components/Shared/UI/policyProse";
import { termsFaqs } from "@/constants/content/faq";
import {
  cancellation,
  changes,
  complaints,
  contactIntro,
  dataProtection,
  delivery,
  electrical,
  faqIntro,
  governingLaw,
  intellectualProperty,
  intro,
  introTitle,
  liability,
  payment,
  placingOrder,
  pricing,
  products,
  relatedIntro,
  relatedPolicies,
  termsContactRows,
  warranty,
  websiteIntro,
  websiteOutro,
  websiteProhibited,
  websiteProhibitedIntro,
  whoWeAreIntro,
  whoWeAreTable,
} from "@/constants/content/termsConditions";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms governing your use of the Techno Vision website and every order you place: products, pricing, payment, delivery, returns, warranty, liability and more.",
};

// Sibling-policy references + email, auto-linked wherever they appear in prose.
const INLINE_LINKS: InlineLink[] = [
  {
    token: "Returns, Refunds and Cancellation Policy",
    href: "/returns-refunds-cancellation",
    internal: true,
  },
  {
    token: "Shipping and Delivery Policy",
    href: "/shipping-and-delivery-policy",
    internal: true,
  },
  {
    token: "Privacy and Cookie Policy",
    href: "/privacy-policy",
    internal: true,
  },
  {
    token: "Product Condition Guide",
    href: "/product-condition-guide",
    internal: true,
  },
  { token: "Complaints Policy", href: "/complaints", internal: true },
  { token: "Payment Terms", href: "/payment-terms", internal: true },
  { token: "Warranty page", href: "/warranty", internal: true },
  {
    token: "support@technovision.example",
    href: "mailto:support@technovision.example",
  },
];

const { Para, Prose, Bullets } = createPolicyProse(INLINE_LINKS);

const TermsAndConditionPage = () => {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Header */}
        <header className="border-b border-border pb-8 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <FileText className="size-7" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Techno Vision
          </p>
        </header>

        <div className="mt-10 space-y-12">
          {/* Intro notice */}
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="size-5 shrink-0 text-primary" />
              <h2 className="text-base font-semibold text-foreground">
                {introTitle}
              </h2>
            </div>
            <Prose paragraphs={intro} className="mt-3" />
          </div>

          {/* 1. Who We Are */}
          <section>
            <H2>1. Who We Are</H2>
            <Para className="mt-4">{whoWeAreIntro}</Para>
            <PolicyTable
              headers={whoWeAreTable.headers}
              rows={whoWeAreTable.rows}
              className="mt-4"
              minWidthClassName="min-w-[32rem]"
            />
          </section>

          {/* 2. Use of Our Website */}
          <section>
            <H2>2. Use of Our Website</H2>
            <Para className="mt-4">{websiteIntro}</Para>
            <Para className="mt-3">{websiteProhibitedIntro}</Para>
            <Bullets items={websiteProhibited} className="mt-3" />
            <Para className="mt-3">{websiteOutro}</Para>
          </section>

          {/* 3. Products and Product Descriptions */}
          <section>
            <H2>3. Products and Product Descriptions</H2>
            <Prose paragraphs={products} className="mt-4" />
          </section>

          {/* 4. Pricing and Availability */}
          <section>
            <H2>4. Pricing and Availability</H2>
            <Prose paragraphs={pricing} className="mt-4" />
          </section>

          {/* 5. Placing an Order */}
          <section>
            <H2>5. Placing an Order</H2>
            <Prose paragraphs={placingOrder} className="mt-4" />
          </section>

          {/* 6. Payment */}
          <section>
            <H2>6. Payment</H2>
            <Prose paragraphs={payment} className="mt-4" />
          </section>

          {/* 7. Delivery */}
          <section>
            <H2>7. Delivery</H2>
            <Prose paragraphs={delivery} className="mt-4" />
          </section>

          {/* 8. Cancellation, Returns and Refunds */}
          <section>
            <H2>8. Cancellation, Returns and Refunds</H2>
            <Prose paragraphs={cancellation} className="mt-4" />
          </section>

          {/* 9. Warranty */}
          <section>
            <H2>9. Warranty</H2>
            <Prose paragraphs={warranty} className="mt-4" />
          </section>

          {/* 10. Electrical and Electronic Equipment */}
          <section>
            <H2>10. Electrical and Electronic Equipment</H2>
            <Prose paragraphs={electrical} className="mt-4" />
          </section>

          {/* 11. Intellectual Property */}
          <section>
            <H2>11. Intellectual Property</H2>
            <Prose paragraphs={intellectualProperty} className="mt-4" />
          </section>

          {/* 12. Our Liability to You */}
          <section>
            <H2>12. Our Liability to You</H2>
            <Prose paragraphs={liability} className="mt-4" />
          </section>

          {/* 13. Data Protection and Privacy */}
          <section>
            <H2>13. Data Protection and Privacy</H2>
            <Para className="mt-4">{dataProtection}</Para>
          </section>

          {/* 14. Complaints */}
          <section>
            <H2>14. Complaints</H2>
            <Para className="mt-4">{complaints}</Para>
          </section>

          {/* 15. Changes to These Terms */}
          <section>
            <H2>15. Changes to These Terms</H2>
            <Para className="mt-4">{changes}</Para>
          </section>

          {/* 16. Governing Law */}
          <section>
            <H2>16. Governing Law</H2>
            <Para className="mt-4">{governingLaw}</Para>
          </section>

          {/* 17. Contact Us */}
          <section>
            <H2>17. Contact Us</H2>
            <Para className="mt-4">{contactIntro}</Para>
            <ContactList rows={termsContactRows} className="mt-6" />
          </section>

          {/* 18. Related Policies */}
          <section>
            <H2>18. Related Policies</H2>
            <Para className="mt-4">{relatedIntro}</Para>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedPolicies.map(({ label, href }) => (
                <li key={label}>
                  {href ? (
                    <Link
                      href={href}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-4 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      <span>{label}</span>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                    </Link>
                  ) : (
                    <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 p-4 text-sm font-medium text-muted-foreground">
                      {label}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* 19. FAQ */}
          <section>
            <H2>19. Frequently Asked Questions</H2>
            <Para className="mt-4">{faqIntro}</Para>
            <Faq items={termsFaqs} className="mt-6" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditionPage;