import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import Faq from "@/components/Shared/UI/Faq";
import { paymentFaqs } from "@/constants/content/faq";
import {
  buyNowPayLaterNote,
  failedPayments,
  howProcessed,
  paymentContactIntro,
  paymentContactRows,
  paymentFaqIntro,
  paymentHeroParagraphs,
  paymentMethods,
  paymentMethodsIntro,
  pricingCurrency,
  refunds,
  returnPostage,
  securityIntro,
  securityMeasures,
  securityNote,
  whenPaymentTaken,
} from "@/constants/content/paymentTerms";

export const metadata: Metadata = {
  title: "Payment Terms",
  description:
    "Which payment methods we accept, when payment is taken, how refunds work, and how we keep your payment details safe through Stripe.",
};

// Renders a section's body paragraphs from a string array.
const Prose = ({ paragraphs }: { paragraphs: string[] }) => (
  <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
    {paragraphs.map((p) => (
      <p key={p}>{p}</p>
    ))}
  </div>
);

const PaymentTermsPage = () => {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Header */}
        <header className="border-b border-border pb-8 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck className="size-7" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Secure Payments, Simple Process
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {paymentHeroParagraphs[0]}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {paymentHeroParagraphs[1]}
          </p>
        </header>

        <div className="mt-12 space-y-12">
          {/* 1. Accepted Payment Methods */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              1. Accepted Payment Methods
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {paymentMethodsIntro}
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="hidden gap-4 border-b border-border bg-muted/40 px-4 py-3 sm:grid sm:grid-cols-[12rem_1fr]">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Payment Method
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Details
                </span>
              </div>
              <ul className="divide-y divide-border">
                {paymentMethods.map(({ method, details }) => (
                  <li
                    key={method}
                    className="grid gap-1 px-4 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4"
                  >
                    <span className="text-sm font-semibold text-foreground">
                      {method}
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {details}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
              {buyNowPayLaterNote}
            </p>
          </section>

          {/* 2. When Payment Is Taken */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              2. When Payment Is Taken
            </h2>
            <Prose paragraphs={whenPaymentTaken} />
          </section>

          {/* 3. How Your Payment Is Processed */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              3. How Your Payment Is Processed
            </h2>
            <Prose paragraphs={howProcessed} />

            <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="size-5 shrink-0 text-primary" />
                <h3 className="text-base font-semibold text-foreground">
                  A Note on Security
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {securityNote.paragraph}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {securityNote.linkPrefix}
                <a
                  href={securityNote.linkHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {securityNote.linkText}
                </a>
                {securityNote.linkSuffix}
              </p>
            </div>
          </section>

          {/* 4. Pricing and Currency */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              4. Pricing and Currency
            </h2>
            <Prose paragraphs={pricingCurrency} />
          </section>

          {/* 5. Failed or Declined Payments */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              5. Failed or Declined Payments
            </h2>
            <Prose paragraphs={failedPayments} />
          </section>

          {/* 6. Return Postage Reimbursement Payments */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              6. Return Postage Reimbursement Payments
            </h2>
            <Prose paragraphs={returnPostage} />
          </section>

          {/* 7. Refunds */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              7. Refunds
            </h2>
            <Prose paragraphs={refunds} />
          </section>

          {/* 8. Payment Security and Your Protection */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              8. Payment Security and Your Protection
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {securityIntro}
            </p>
            <ul className="mt-5 space-y-3">
              {securityMeasures.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground shadow-sm"
                >
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 9. Contact Us */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              9. Contact Us
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {paymentContactIntro}
            </p>
            <ContactList rows={paymentContactRows} className="mt-6" />
          </section>

          {/* 10. FAQ */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              10. Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {paymentFaqIntro}
            </p>
            <Faq items={paymentFaqs} className="mt-6" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default PaymentTermsPage;