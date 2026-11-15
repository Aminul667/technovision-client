import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import Faq from "@/components/Shared/UI/Faq";
import { complaintsFaqs } from "@/constants/content/faq";
import {
  acknowledgement,
  commitment,
  complaintsContactRows,
  contactIntro,
  faqIntro,
  formalChannels,
  formalIntro,
  formalOutro,
  howToRaise,
  includeItems,
  investigation,
  policies,
  policiesIntro,
  policiesNote,
  resolution,
  timeframes,
  unresolved,
  whatToIncludeIntro,
  whatToIncludeOutro,
} from "@/constants/content/complaints";

export const metadata: Metadata = {
  title: "Complaints Policy",
  description:
    "How to raise a complaint with Techno Vision, how we handle it, our response timeframes and answers to common questions.",
};

const linkClass =
  "rounded-sm text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

const ComplaintsPage = () => {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Header */}
        <header className="border-b border-border pb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Complaints Policy
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Techno Vision
          </p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Last Updated: June {new Date().getFullYear()}
          </span>
        </header>

        <div className="mt-12 space-y-12">
          {/* Our Commitment */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              Our Commitment to You
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              {commitment.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          {/* 1. Read Our Policies */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              1. Please Read Our Policies Before Raising a Complaint
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {policiesIntro}
            </p>

            <ul className="mt-6 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              {policies.map(({ label, href }) => (
                <li key={label} className="flex items-center justify-between gap-4 p-4">
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
                </li>
              ))}
            </ul>

            <p className="mt-6 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
              {policiesNote}
            </p>
          </section>

          {/* 2. How to Raise a Complaint */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              2. How to Raise a Complaint
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              {howToRaise.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ContactList rows={complaintsContactRows} className="mt-6" />
          </section>

          {/* 3. What to Include */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              3. What to Include in Your Complaint
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {whatToIncludeIntro}
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {includeItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {whatToIncludeOutro}
            </p>
          </section>

          {/* 4. How We Handle */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              4. How We Handle Your Complaint
            </h2>
            <div className="mt-5 space-y-6">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  4.1 Acknowledgement
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {acknowledgement}
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  4.2 Investigation
                </h3>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {investigation.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  4.3 Resolution
                </h3>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {resolution.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  4.4 Formal Complaints
                </h3>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>{formalIntro}</p>
                  <ul className="space-y-2">
                    {formalChannels.map(({ label, text }) => (
                      <li key={label} className="flex gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>
                          <span className="font-medium text-foreground">
                            {label}
                          </span>{" "}
                          {text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p>{formalOutro}</p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Response Timeframes */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              5. Our Response Timeframes at a Glance
            </h2>
            <ul className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              {timeframes.map(({ stage, target }) => (
                <li
                  key={stage}
                  className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="text-sm font-medium text-foreground sm:w-72 sm:shrink-0">
                    {stage}
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {target}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. If Unresolved */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              6. If Your Complaint Remains Unresolved
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {unresolved}
            </p>
          </section>

          {/* 7. Contact Us */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              7. Contact Us
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {contactIntro}
            </p>
            <ContactList rows={complaintsContactRows} className="mt-6" />
          </section>

          {/* 8. FAQ */}
          <section>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              8. Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {faqIntro}
            </p>
            <Faq items={complaintsFaqs} className="mt-6" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ComplaintsPage;