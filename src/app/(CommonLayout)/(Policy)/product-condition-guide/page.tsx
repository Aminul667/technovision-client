import { CheckCircle2, Info, Layers } from "lucide-react";
import type { Metadata } from "next";

import PolicyTable from "@/components/Shared/UI/PolicyTable";
import {
  grades,
  guideIntro,
  importantNotice,
  quickReferenceTable,
} from "@/constants/content/conditionGuide";

export const metadata: Metadata = {
  title: "Product Condition Guide",
  description:
    "Understand exactly what each of our six refurbished condition grades means, from New to Stallone, so you know what to expect before you buy.",
};

const ProductConditionGuidePage = () => {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Header */}
        <header className="border-b border-border pb-8 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Layers className="size-7" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Product Condition Guide
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Techno Vision
          </p>
        </header>

        <div className="mt-10 space-y-12">
          {/* Intro */}
          <section>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              {guideIntro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          {/* Quick Reference */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              Quick Reference: Condition Overview
            </h2>
            <PolicyTable
              headers={quickReferenceTable.headers}
              rows={quickReferenceTable.rows}
              className="mt-5"
            />
          </section>

          {/* Detailed Descriptions */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              Detailed Condition Descriptions
            </h2>
            <div className="mt-6 space-y-5">
              {grades.map(({ name, tagline, description, features, tone }) => (
                <article
                  key={name}
                  className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-1.5 ${tone}`}
                  />
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden
                      className={`size-3 shrink-0 rounded-full ${tone}`}
                    />
                    <h3 className="text-lg font-bold uppercase tracking-wide text-foreground">
                      {name}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-primary">
                    {tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                  <ul className="mt-5 grid gap-2.5">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Important Notice */}
          <section>
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <Info className="size-5 shrink-0 text-primary" />
                <h2 className="text-base font-semibold text-foreground">
                  Important Notice
                </h2>
              </div>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {importantNotice.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductConditionGuidePage;