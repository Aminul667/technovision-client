import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import Faq from "@/components/Shared/UI/Faq";
import PolicyTable from "@/components/Shared/UI/PolicyTable";
import {
  H2,
  H3,
  createPolicyProse,
  linkify,
  type InlineLink,
} from "@/components/Shared/UI/policyProse";
import { privacyFaqs } from "@/constants/content/faq";
import {
  changes,
  collectIntro,
  collectMeans,
  collectMeansIntro,
  commitment,
  contactIntro,
  cookieControl,
  cookieFuture,
  cookieIntro,
  cookieThirdParty,
  cookieTypesBullets,
  cookieTypesIntro,
  cookieTypesOutro,
  cookieWhat,
  dataAutoTable,
  dataDirectTable,
  dataNotCollected,
  externalLinks,
  faqIntro,
  marketing,
  privacyContactRows,
  retentionIntro,
  retentionOutro,
  retentionTable,
  returnedDevices,
  returnedDevicesBullets,
  returnedDevicesNote,
  rightsIntro,
  rightsOutro,
  rightsTable,
  securityBullets,
  securityIntro,
  securityOutro,
  shareIntro,
  shareOutro,
  shareTable,
  useIntro,
  useOutro,
  useTable,
  whoWeAreIntro,
  whoWeAreOutro,
  whoWeAreTable,
} from "@/constants/content/privacyPolicy";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy",
  description:
    "How Techno Vision collects, uses, shares and protects your personal data, your rights under UK GDPR, and our use of cookies.",
};

// Inline references rendered as links wherever they appear in prose.
const INLINE_LINKS: InlineLink[] = [
  {
    token: "support@technovision.example",
    href: "mailto:support@technovision.example",
  },
  {
    token: "Returns, Refunds and Cancellation Policy",
    href: "/returns-refunds-cancellation",
    internal: true,
  },
  { token: "stripe.com/gb/privacy", href: "https://stripe.com/gb/privacy" },
  { token: "www.aboutcookies.org", href: "https://www.aboutcookies.org" },
];

const { Para, Prose, Bullets, LeadList } = createPolicyProse(INLINE_LINKS);

const PrivacyPolicyPage = () => {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Header */}
        <header className="border-b border-border pb-8 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck className="size-7" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Privacy &amp; Cookie Policy
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Techno Vision
          </p>
        </header>

        <div className="mt-10 space-y-12">
          {/* Our Commitment */}
          <section>
            <H2>Our Commitment to Your Privacy</H2>
            <Prose paragraphs={commitment} className="mt-4" />
          </section>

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
            <Para className="mt-4">{whoWeAreOutro}</Para>
          </section>

          {/* 2. What Personal Data We Collect */}
          <section>
            <H2>2. What Personal Data We Collect</H2>
            <Prose paragraphs={collectIntro} className="mt-4" />
            <div className="mt-6 space-y-6">
              <div>
                <H3>2.1 Data You Give Us Directly</H3>
                <PolicyTable
                  headers={dataDirectTable.headers}
                  rows={dataDirectTable.rows}
                  className="mt-3"
                  minWidthClassName="min-w-[32rem]"
                />
              </div>
              <div>
                <H3>2.2 Data Collected Automatically</H3>
                <PolicyTable
                  headers={dataAutoTable.headers}
                  rows={dataAutoTable.rows}
                  className="mt-3"
                  minWidthClassName="min-w-[32rem]"
                />
              </div>
              <div>
                <H3>2.3 Data We Do Not Collect</H3>
                <Para className="mt-2">{dataNotCollected}</Para>
              </div>
            </div>
          </section>

          {/* 3. How We Use Your Data and Why */}
          <section>
            <H2>3. How We Use Your Data and Why</H2>
            <Para className="mt-4">{useIntro}</Para>
            <PolicyTable
              headers={useTable.headers}
              rows={useTable.rows}
              className="mt-4"
              minWidthClassName="min-w-[44rem]"
            />
            <Para className="mt-4">{useOutro}</Para>
          </section>

          {/* 4. How We Collect Your Data */}
          <section>
            <H2>4. How We Collect Your Data</H2>
            <Para className="mt-4">{collectMeansIntro}</Para>
            <LeadList items={collectMeans} className="mt-3" />
          </section>

          {/* 5. Who We Share Your Data With */}
          <section>
            <H2>5. Who We Share Your Data With</H2>
            <Para className="mt-4">{shareIntro}</Para>
            <PolicyTable
              headers={shareTable.headers}
              rows={shareTable.rows}
              className="mt-4"
            />
            <Para className="mt-4">{shareOutro}</Para>
          </section>

          {/* 6. Personal Data on Returned Devices */}
          <section>
            <H2>6. Personal Data on Returned Devices</H2>
            <Prose paragraphs={returnedDevices} className="mt-4" />
            <Bullets items={returnedDevicesBullets} className="mt-4" />
            <p className="mt-6 rounded-xl border border-border bg-muted/40 p-5 text-sm leading-relaxed text-muted-foreground">
              {linkify(returnedDevicesNote, INLINE_LINKS)}
            </p>
          </section>

          {/* 7. How Long We Keep Your Data */}
          <section>
            <H2>7. How Long We Keep Your Data</H2>
            <Para className="mt-4">{retentionIntro}</Para>
            <PolicyTable
              headers={retentionTable.headers}
              rows={retentionTable.rows}
              className="mt-4"
            />
            <Para className="mt-4">{retentionOutro}</Para>
          </section>

          {/* 8. Your Rights */}
          <section>
            <H2>8. Your Rights Under UK GDPR</H2>
            <Para className="mt-4">{rightsIntro}</Para>
            <PolicyTable
              headers={rightsTable.headers}
              rows={rightsTable.rows}
              className="mt-4"
            />
            <Para className="mt-4">{rightsOutro}</Para>
          </section>

          {/* 9. Cookie Policy */}
          <section>
            <H2>9. Cookie Policy</H2>
            <Para className="mt-4">{cookieIntro}</Para>
            <div className="mt-6 space-y-6">
              <div>
                <H3>9.1 What Are Cookies?</H3>
                <Para className="mt-2">{cookieWhat}</Para>
              </div>
              <div>
                <H3>9.2 Types of Cookies We Use</H3>
                <Para className="mt-2">{cookieTypesIntro}</Para>
                <Bullets items={cookieTypesBullets} className="mt-3" />
                <Para className="mt-3">{cookieTypesOutro}</Para>
              </div>
              <div>
                <H3>9.3 Third Party Cookies</H3>
                <Para className="mt-2">{cookieThirdParty}</Para>
              </div>
              <div>
                <H3>9.4 How to Control Cookies</H3>
                <Para className="mt-2">{cookieControl}</Para>
              </div>
              <div>
                <H3>9.5 Future Changes</H3>
                <Para className="mt-2">{cookieFuture}</Para>
              </div>
            </div>
          </section>

          {/* 10. How We Keep Your Data Secure */}
          <section>
            <H2>10. How We Keep Your Data Secure</H2>
            <Para className="mt-4">{securityIntro}</Para>
            <Bullets items={securityBullets} className="mt-4" />
            <Para className="mt-4">{securityOutro}</Para>
          </section>

          {/* 11. Marketing Communications */}
          <section>
            <H2>11. Marketing Communications</H2>
            <Prose paragraphs={marketing} className="mt-4" />
          </section>

          {/* 12. Links to Other Websites */}
          <section>
            <H2>12. Links to Other Websites</H2>
            <Para className="mt-4">{externalLinks}</Para>
          </section>

          {/* 13. Changes to This Policy */}
          <section>
            <H2>13. Changes to This Policy</H2>
            <Para className="mt-4">{changes}</Para>
          </section>

          {/* 14. Contact Us */}
          <section>
            <H2>14. Contact Us</H2>
            <Para className="mt-4">{contactIntro}</Para>
            <ContactList rows={privacyContactRows} className="mt-6" />
          </section>

          {/* 15. FAQ */}
          <section>
            <H2>15. Frequently Asked Questions</H2>
            <Para className="mt-4">{faqIntro}</Para>
            <Faq items={privacyFaqs} className="mt-6" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
