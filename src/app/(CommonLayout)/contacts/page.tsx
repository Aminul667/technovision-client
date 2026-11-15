import { CheckCircle2, Headset, Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import ContactForm from "@/components/Pages/Contact/ContactForm";
import ContactNotice from "@/components/Shared/UI/ContactNotice";
import { CONTACT } from "@/constants/contact";
import type { ChannelTone } from "@/constants/content/contact";
import {
  contactChannels,
  contactGuidance,
  contactHero,
} from "@/constants/content/contact";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Techno Vision. Reach our UK-based team by WhatsApp, phone or email, or send us a message and we'll get back to you.",
};

// Soft accent per channel chip. `/10` backgrounds read correctly in both
// themes; text colour gets a lighter dark-mode variant.
const toneChip: Record<ChannelTone, string> = {
  blue: "bg-primary/10 text-primary",
  green: "bg-success/10 text-success",
  indigo: "bg-primary/10 text-primary",
  amber: "bg-warning/10 text-warning",
  violet: "bg-primary/10 text-primary",
};

const ContactsPage = () => {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/10 via-primary/5 to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:py-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Headset className="size-3.5" />
              {contactHero.eyebrow}
            </span>
            <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {contactHero.title}
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
              {contactGuidance.intro}
            </p>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground">
              {contactGuidance.policyNote.before}
              <Link
                href={contactGuidance.policyNote.href}
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                {contactGuidance.policyNote.linkLabel}
              </Link>
              {contactGuidance.policyNote.after}
            </p>
          </div>

          {/* Decorative graphic */}
          <div aria-hidden className="relative hidden justify-self-end lg:block">
            <div className="relative size-44">
              <div className="absolute inset-4 rounded-[2rem] bg-primary/10 blur-2xl" />
              <div className="relative flex h-full items-center justify-center">
                <div className="relative flex size-28 items-center justify-center rounded-3xl border border-primary/20 bg-card shadow-sm">
                  <Mail className="size-14 text-primary" strokeWidth={1.25} />
                  <span className="absolute -right-4 -top-4 flex size-12 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-sm">
                    <MessageCircle className="size-6" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6 lg:py-20">
        {/* What to include in your query */}
        <section className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-foreground">
            {contactGuidance.checklistIntro}
          </h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {contactGuidance.checklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {contactGuidance.outro}
          </p>
        </section>

        {/* Get in touch + form */}
        <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Left: channels */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Get in touch</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Choose the best way to reach us. We&apos;ll get back to you as
                soon as possible.
              </p>
            </div>

            <ContactNotice />

            <ul className="space-y-3">
              {contactChannels.map(
                ({ icon: Icon, tone, label, value, sub, href, external, note }) => (
                  <li
                    key={label}
                    className="rounded-xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/40"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={cn(
                          "inline-flex size-11 shrink-0 items-center justify-center rounded-xl",
                          toneChip[tone],
                        )}
                      >
                        <Icon className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-foreground">
                            {label}
                          </p>
                          {note && (
                            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                              {note}
                            </span>
                          )}
                        </div>
                        {sub && (
                          <p className="mt-0.5 text-sm text-muted-foreground">
                            {sub}
                          </p>
                        )}
                        {href ? (
                          <a
                            href={href}
                            {...(external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className="mt-1 inline-block rounded-sm text-sm font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm font-medium text-foreground">
                            {value}
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                ),
              )}
            </ul>

          </div>

          {/* Right: form */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-foreground">
              Send us a message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Fill out the form below and we&apos;ll respond to your enquiry,
              usually the same working day.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* Company / legal line */}
        <section className="border-t border-border pt-8">
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            {CONTACT.company.name} &nbsp;|&nbsp; {CONTACT.company.registration}{" "}
            &nbsp;|&nbsp; {CONTACT.company.vat}
            <br />
            {CONTACT.address.inline}
          </p>
        </section>
      </div>
    </div>
  );
};

export default ContactsPage;
