import { Info, PackageX, Truck } from "lucide-react";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import Faq from "@/components/Shared/UI/Faq";
import PolicyTable from "@/components/Shared/UI/PolicyTable";
import {
  H2,
  H3,
  createPolicyProse,
  type InlineLink,
} from "@/components/Shared/UI/policyProse";
import { shippingFaqs } from "@/constants/content/faq";
import {
  changeAddressIntro,
  changeAddressLead,
  changeAddressOptions,
  changeAddressOutro,
  collectionNote,
  collectionTitle,
  contactIntro,
  couriersIntro,
  couriersTable,
  coverageAreas,
  coverageContact,
  coverageIntro,
  coverageOutro,
  cutoffBullets,
  cutoffIntro,
  cutoffTitle,
  delayActions,
  delayCircumstances,
  delaysIntro,
  deliveryOptionsIntro,
  deliveryOptionsTable,
  dhlBullets,
  dispatchHow,
  failedIntro,
  faqIntro,
  freeDelivery,
  freeDeliveryTitle,
  orderConfirmation,
  overview,
  parcelReturnedDeduction,
  parcelReturnedIntro,
  parcelReturnedOptions,
  parcelReturnedRebook,
  parcelReturnedRef,
  preferredCourier,
  royalMailBullets,
  shippingContactRows,
  trackingIntro,
  trackingLinks,
  trackingOutro,
  transitDamage,
} from "@/constants/content/shippingPolicy";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description:
    "Free UK delivery on every order: our delivery options, dispatch times, couriers, tracking, coverage, and how we handle failed deliveries and delays.",
};

// Inline references rendered as links wherever they appear in prose.
const INLINE_LINKS: InlineLink[] = [
  {
    token: "localhost:3000/returns",
    href: "/returns-refunds-cancellation",
    internal: true,
  },
  {
    token: "Returns, Refunds & Cancellation Policy",
    href: "/returns-refunds-cancellation",
    internal: true,
  },
  {
    token: "support@technovision.example",
    href: "mailto:support@technovision.example",
  },
  {
    token: "www.royalmail.com/track-your-item",
    href: "https://www.royalmail.com/track-your-item",
  },
  {
    token: "www.dhl.com/gb-en/home/tracking",
    href: "https://www.dhl.com/gb-en/home/tracking",
  },
];

const { Para, Prose, Bullets, LeadList } = createPolicyProse(INLINE_LINKS);

const ShippingDeliveryPolicy = () => {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Header */}
        <header className="border-b border-border pb-8 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Truck className="size-7" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Shipping &amp; Delivery Policy
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Techno Vision
          </p>
        </header>

        <div className="mt-10 space-y-12">
          {/* Free delivery highlight */}
          <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Truck className="size-5" />
              </span>
              <h2 className="text-lg font-bold text-foreground sm:text-xl">
                {freeDeliveryTitle}
              </h2>
            </div>
            <Prose paragraphs={freeDelivery} className="mt-4" />
          </div>

          {/* 1. Overview */}
          <section>
            <H2>1. Overview</H2>
            <Prose paragraphs={overview} className="mt-4" />
          </section>

          {/* 2. Delivery Options & Timeframes */}
          <section>
            <H2>2. Delivery Options &amp; Timeframes</H2>
            <Para className="mt-4">{deliveryOptionsIntro}</Para>
            <PolicyTable
              headers={deliveryOptionsTable.headers}
              rows={deliveryOptionsTable.rows}
              className="mt-4"
              minWidthClassName="min-w-[48rem]"
            />
            <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-5">
              <div className="flex items-center gap-2.5">
                <Info className="size-5 shrink-0 text-primary" />
                <H3>{cutoffTitle}</H3>
              </div>
              <Para className="mt-3">{cutoffIntro}</Para>
              <Bullets items={cutoffBullets} className="mt-3" />
            </div>
          </section>

          {/* 3. Dispatch & Courier Services */}
          <section>
            <H2>3. Dispatch &amp; Courier Services</H2>
            <div className="mt-4 space-y-6">
              <div>
                <H3>3.1 How We Dispatch Your Order</H3>
                <Para className="mt-2">{dispatchHow}</Para>
              </div>
              <div>
                <H3>3.2 Our Courier Partners</H3>
                <Prose paragraphs={couriersIntro} className="mt-2" />
                <PolicyTable
                  headers={couriersTable.headers}
                  rows={couriersTable.rows}
                  className="mt-4"
                  minWidthClassName="min-w-[36rem]"
                />
              </div>
              <div>
                <H3>3.3 Customer Preferred Courier: Not Accepted</H3>
                <Para className="mt-2">{preferredCourier}</Para>
              </div>
            </div>
          </section>

          {/* 4. Order Confirmation & Tracking */}
          <section>
            <H2>4. Order Confirmation &amp; Tracking</H2>
            <div className="mt-4 space-y-6">
              <div>
                <H3>4.1 Order Confirmation</H3>
                <Prose paragraphs={orderConfirmation} className="mt-2" />
              </div>
              <div>
                <H3>4.2 Changing Your Delivery Address</H3>
                <Para className="mt-2">{changeAddressIntro}</Para>
                <Para className="mt-3">{changeAddressLead}</Para>
                <LeadList items={changeAddressOptions} className="mt-3" />
                <Para className="mt-3">{changeAddressOutro}</Para>
              </div>
              <div>
                <H3>4.3 Dispatch Confirmation &amp; Tracking</H3>
                <Para className="mt-2">{trackingIntro}</Para>
                <Bullets items={trackingLinks} className="mt-3" />
                <Para className="mt-3">{trackingOutro}</Para>
              </div>
            </div>
          </section>

          {/* 5. Delivery Coverage */}
          <section>
            <H2>5. Delivery Coverage: United Kingdom</H2>
            <Prose paragraphs={coverageIntro} className="mt-4" />
            <Bullets items={coverageAreas} className="mt-4" />
            <Para className="mt-4">{coverageOutro}</Para>
            <div className="mt-6 rounded-xl border border-border bg-muted/40 p-5">
              <div className="flex items-center gap-2.5">
                <PackageX className="size-5 shrink-0 text-primary" />
                <H3>{collectionTitle}</H3>
              </div>
              <Para className="mt-3">{collectionNote}</Para>
            </div>
            <Para className="mt-6">{coverageContact}</Para>
          </section>

          {/* 6. Failed & Missed Deliveries */}
          <section>
            <H2>6. Failed &amp; Missed Deliveries</H2>
            <Para className="mt-4">{failedIntro}</Para>
            <div className="mt-6 space-y-6">
              <div>
                <H3>6.1 Royal Mail: Failed Delivery Process</H3>
                <Bullets items={royalMailBullets} className="mt-3" />
              </div>
              <div>
                <H3>6.2 DHL: Failed Delivery Process</H3>
                <Bullets items={dhlBullets} className="mt-3" />
              </div>
              <div>
                <H3>6.3 Parcel Returned to Us by Courier</H3>
                <Para className="mt-2">{parcelReturnedIntro}</Para>
                <LeadList items={parcelReturnedOptions} className="mt-3" />
                <Para className="mt-3">{parcelReturnedDeduction}</Para>
                <Para className="mt-3">{parcelReturnedRebook}</Para>
                <Para className="mt-3">{parcelReturnedRef}</Para>
              </div>
            </div>
          </section>

          {/* 7. Delivery Delays */}
          <section>
            <H2>7. Delivery Delays</H2>
            <Para className="mt-4">{delaysIntro}</Para>
            <div className="mt-6 space-y-6">
              <div>
                <H3>7.1 Circumstances Outside Our Control</H3>
                <Bullets items={delayCircumstances} className="mt-3" />
              </div>
              <div>
                <H3>7.2 What We Will Do for Delays</H3>
                <Prose paragraphs={delayActions} className="mt-2" />
              </div>
            </div>
          </section>

          {/* 8. Items Damaged in Transit */}
          <section>
            <H2>8. Items Damaged in Transit</H2>
            <Prose paragraphs={transitDamage} className="mt-4" />
          </section>

          {/* 9. Contact Us */}
          <section>
            <H2>9. Contact Us</H2>
            <Para className="mt-4">{contactIntro}</Para>
            <ContactList rows={shippingContactRows} className="mt-6" />
          </section>

          {/* 10. FAQ */}
          <section>
            <H2>10. Frequently Asked Questions</H2>
            <Para className="mt-4">{faqIntro}</Para>
            <Faq items={shippingFaqs} className="mt-6" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ShippingDeliveryPolicy;
