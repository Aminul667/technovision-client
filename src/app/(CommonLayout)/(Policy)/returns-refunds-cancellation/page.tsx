import {
  Info,
  Lightbulb,
  type LucideIcon,
  RotateCcw,
  Scale,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import ContactList from "@/components/Shared/UI/ContactList";
import Faq from "@/components/Shared/UI/Faq";
import PolicyTable from "@/components/Shared/UI/PolicyTable";
import {
  H2,
  H3,
  createPolicyProse,
} from "@/components/Shared/UI/policyProse";
import { returnsFaqs } from "@/constants/content/faq";
import type { Callout as CalloutData } from "@/constants/content/returnsPolicy";
import {
  accessories,
  burdenOfProofCallout,
  cancelConfirm,
  cancelIntro,
  conditionAssessmentTable,
  conditionDamaged,
  conditionDamagedIntro,
  conditionMain,
  conditionPara,
  conditionScope,
  contactMethods,
  damageDeduction,
  damageTypes,
  damageTypesIntro,
  damageTypesTitle,
  dataRemovalAfterGuidance,
  dataRemovalRefundEmphasis,
  dataRemovalRefundIntro,
  dataRemovalRefundList,
  dataRemovalRefundNote,
  dataRemovalRemoteList,
  dataRemovalSevere,
  dataRemovalSevereIntro,
  dataRemovalUnableIntro,
  dataRemovalUnablePara1,
  dataRemovalUnablePara2,
  dataRemovalWarrantyEmphasis,
  dataRemovalWarrantyPara,
  dhlBullets,
  dispatchBullets,
  dispatchIntro,
  dispatchNote,
  dispatchedIntro,
  dispatchedNote,
  dispatchedOptions,
  failedDeliveryIntro,
  frameworkTable,
  legalIntro,
  legalTable,
  lateRefundSteps,
  modelForm,
  modelFormIntro,
  notEligible,
  overview,
  packagingCallout,
  packagingIntro,
  packagingNoOriginal,
  packagingNoOriginalIntro,
  packagingOriginal,
  parcelReturnedCallout,
  postageIntro,
  postagePara,
  postageTable,
  practicalExample,
  refundDeductionTable,
  refundTimeframeTable,
  requiredInfo,
  requiredInfoIntro,
  requiredInfoNote,
  returnAddressLines,
  returnAddressNote,
  returnsContactRows,
  royalMailBullets,
  s2Intro,
  s3Intro,
  s31Emphasis,
  s31Para,
  s39,
  s41,
  s42,
  s43Intro,
  s4Intro,
  s51,
  s52Intro,
  s53,
  s5Intro,
  s61,
  s65Intro,
  s6Intro,
  s71Intro,
  s71Note,
  s72Intro,
  s7Intro,
  s81,
  s9Intro,
  statutoryNotice,
  warrantyCovers,
  warrantyMethods,
  warrantyNotCovers,
  warrantyRemedy,
} from "@/constants/content/returnsPolicy";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Returns, Refunds & Cancellation Policy",
  description:
    "How to cancel, return, or claim under warranty with Techno Vision: your statutory rights, our voluntary 30-day returns, refund timeframes and our 6-month warranty.",
};

const { Prose, Bullets, LeadList } = createPolicyProse();

const MethodList = ({ items }: { items: string[] }) => (
  <ul className="mt-4 space-y-2 rounded-xl border border-border bg-card p-4 shadow-sm">
    {items.map((line) => {
      const [label, ...rest] = line.split(": ");
      return (
        <li
          key={line}
          className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
        >
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
          <span>
            <span className="font-medium text-foreground">{label}:</span>{" "}
            {rest.join(": ")}
          </span>
        </li>
      );
    })}
  </ul>
);

const Callout = ({
  data,
  icon: Icon = Info,
  tone = "muted",
  className,
}: {
  data: CalloutData;
  icon?: LucideIcon;
  tone?: "primary" | "muted";
  className?: string;
}) => (
  <div
    className={cn(
      "rounded-xl border p-5",
      tone === "primary"
        ? "border-primary/30 bg-primary/5"
        : "border-border bg-muted/40",
      className
    )}
  >
    <div className="flex items-center gap-2.5">
      <Icon className="size-5 shrink-0 text-primary" />
      <H3>{data.title}</H3>
    </div>
    <Prose paragraphs={data.paragraphs} className="mt-3" />
  </div>
);

const ReturnsPolicyPage = () => {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Header */}
        <header className="border-b border-border pb-8 text-center">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <RotateCcw className="size-7" />
          </span>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Returns, Refunds &amp; Cancellation Policy
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Techno Vision
          </p>
        </header>

        <div className="mt-10 space-y-12">
          {/* Statutory Rights Notice */}
          <Callout data={statutoryNotice} icon={ShieldCheck} tone="primary" />

          {/* 1. Overview */}
          <section>
            <H2>1. Overview</H2>
            <Prose paragraphs={overview} className="mt-4" />
            <h3 className="mt-8 text-base font-semibold text-foreground">
              Policy Framework at a Glance
            </h3>
            <PolicyTable
              headers={frameworkTable.headers}
              rows={frameworkTable.rows}
              className="mt-4"
            />
          </section>

          {/* 2. Order Cancellation Before Dispatch */}
          <section>
            <H2>2. Order Cancellation Before Dispatch</H2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {s2Intro}
            </p>

            <div className="mt-6 space-y-6">
              <div>
                <H3>2.1 Our Dispatch Timeframes</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {dispatchIntro}
                </p>
                <Bullets items={dispatchBullets} className="mt-3" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {dispatchNote}
                </p>
              </div>

              <div>
                <H3>2.2 How to Cancel Before Dispatch</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cancelIntro}
                </p>
                <MethodList items={contactMethods} />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {cancelConfirm}
                </p>
              </div>

              <div>
                <H3>2.3 If the Item Has Already Been Dispatched</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {dispatchedIntro}
                </p>
                <LeadList items={dispatchedOptions} className="mt-3" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {dispatchedNote}
                </p>
              </div>

              <div>
                <H3>2.4 Failed Delivery: What Happens If You Are Not Home</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {failedDeliveryIntro}
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <H3>Royal Mail</H3>
                    <Bullets items={royalMailBullets} className="mt-3" />
                  </div>
                  <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <H3>DHL</H3>
                    <Bullets items={dhlBullets} className="mt-3" />
                  </div>
                </div>
                <Callout
                  data={parcelReturnedCallout}
                  icon={TriangleAlert}
                  className="mt-4"
                />
              </div>
            </div>
          </section>

          {/* 3. How to Return an Item */}
          <section>
            <H2>
              3. How to Return an Item: Applies to All Return and Warranty
              Periods
            </H2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {s3Intro}
            </p>

            <div className="mt-6 space-y-6">
              <div>
                <H3>3.1 Contact Us Before Returning (Mandatory)</H3>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {s31Emphasis}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s31Para}
                </p>
                <MethodList items={contactMethods} />
              </div>

              <div>
                <H3>3.2 Return Address</H3>
                <address className="mt-3 rounded-xl border border-border bg-card p-5 text-sm not-italic leading-relaxed text-foreground shadow-sm">
                  {returnAddressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {returnAddressNote}
                </p>
              </div>

              <div>
                <H3>3.3 Required Information to Include With Your Return</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {requiredInfoIntro}
                </p>
                <Bullets items={requiredInfo} className="mt-3" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {requiredInfoNote}
                </p>
              </div>

              <div>
                <H3>3.4 Return Packaging: How to Pack Your Item Safely</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {packagingIntro}
                </p>
                <LeadList items={[packagingOriginal]} className="mt-3" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {packagingNoOriginalIntro}
                </p>
                <Bullets items={packagingNoOriginal} className="mt-3" />
                <Callout
                  data={packagingCallout}
                  icon={TriangleAlert}
                  className="mt-4"
                />
              </div>

              <div>
                <H3>
                  3.5 Item Condition Requirement for Return Eligibility: All
                  Periods
                </H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {conditionScope}
                </p>
                <p className="mt-3 text-sm font-medium text-foreground">
                  {conditionMain}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {conditionPara}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {conditionDamagedIntro}
                </p>
                <LeadList items={conditionDamaged} className="mt-3" />
                <Callout
                  data={practicalExample}
                  icon={Lightbulb}
                  className="mt-4"
                />
              </div>

              <div>
                <H3>
                  3.6 Removal of Personal Data, Accounts, and Security Locks
                </H3>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {dataRemovalRefundEmphasis}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {dataRemovalRefundIntro}
                </p>
                <Bullets items={dataRemovalRefundList} className="mt-3" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {dataRemovalRefundNote}
                </p>

                <p className="mt-5 text-sm font-medium text-foreground">
                  {dataRemovalWarrantyEmphasis}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {dataRemovalWarrantyPara}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {dataRemovalUnableIntro}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {dataRemovalUnablePara1}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {dataRemovalUnablePara2}
                </p>
                <Bullets items={dataRemovalRemoteList} className="mt-3" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {dataRemovalAfterGuidance}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {dataRemovalSevereIntro}
                </p>
                <Prose paragraphs={dataRemovalSevere} className="mt-2" />
              </div>

              <div>
                <H3>3.7 Damage: Types That Affect Return Eligibility</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {damageTypesIntro}
                </p>
                <div className="mt-4 rounded-xl border border-border bg-muted/40 p-5">
                  <h4 className="text-sm font-semibold text-foreground">
                    {damageTypesTitle}
                  </h4>
                  <Bullets items={damageTypes} className="mt-3" />
                  <p className="mt-4 rounded-lg border border-border bg-card p-3 text-sm font-medium text-foreground">
                    {damageDeduction}
                  </p>
                </div>
              </div>

              <div>
                <H3>3.8 Return Postage: Who Pays and When</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {postageIntro}
                </p>
                <PolicyTable
                  headers={postageTable.headers}
                  rows={postageTable.rows}
                  className="mt-4"
                />
                <Prose paragraphs={postagePara} className="mt-4" />
              </div>

              <div>
                <H3>3.9 Receipt Acknowledgement and Inspection Notification</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s39}
                </p>
              </div>
            </div>
          </section>

          {/* 4. Statutory 14-Day Cancellation Right */}
          <section>
            <H2>4. Your Statutory 14-Day Cancellation Right (Change of Mind)</H2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {s4Intro}
            </p>
            <div className="mt-6 space-y-6">
              <div>
                <H3>4.1 How to Exercise Your Right</H3>
                <Prose paragraphs={s41} className="mt-2" />
              </div>
              <div>
                <H3>4.2 Return Postage: Statutory Period</H3>
                <Prose paragraphs={s42} className="mt-2" />
              </div>
              <div>
                <H3>4.3 Refund: Deduction Framework</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s43Intro}
                </p>
                <PolicyTable
                  headers={refundDeductionTable.headers}
                  rows={refundDeductionTable.rows}
                  className="mt-4"
                  minWidthClassName="min-w-[48rem]"
                />
              </div>
            </div>
          </section>

          {/* 5. Voluntary 30-Day Return Policy */}
          <section>
            <H2>5. Our Voluntary 30-Day Return Policy (Days 15–30)</H2>
            <Prose paragraphs={s5Intro} className="mt-4" />
            <div className="mt-6 space-y-6">
              <div>
                <H3>5.1 Return Postage: Voluntary Period</H3>
                <Prose paragraphs={s51} className="mt-2" />
              </div>
              <div>
                <H3>5.2 Condition Assessment: Days 15–30</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s52Intro}
                </p>
                <PolicyTable
                  headers={conditionAssessmentTable.headers}
                  rows={conditionAssessmentTable.rows}
                  className="mt-4"
                />
              </div>
              <div>
                <H3>5.3 Refund Processing: Days 15–30</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s53}
                </p>
              </div>
            </div>
          </section>

          {/* 6. Six-Month Service Warranty */}
          <section>
            <H2>
              6. Six-Month Service Warranty: Days 31 to 180 (6 Months From
              Purchase Date)
            </H2>
            <Prose paragraphs={s6Intro} className="mt-4" />
            <div className="mt-6 space-y-6">
              <div>
                <H3>6.1 Return Postage: Warranty Period (Days 31–180)</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s61}
                </p>
              </div>
              <div>
                <H3>6.2 What the Warranty Covers</H3>
                <Bullets items={warrantyCovers} className="mt-3" />
              </div>
              <div>
                <H3>6.3 What the Warranty Does Not Cover</H3>
                <Bullets items={warrantyNotCovers} className="mt-3" />
              </div>
              <div>
                <H3>6.4 Warranty Remedy: Repair or Replacement</H3>
                <LeadList items={warrantyRemedy} className="mt-3" />
                <Callout
                  data={burdenOfProofCallout}
                  icon={Scale}
                  tone="primary"
                  className="mt-4"
                />
              </div>
              <div>
                <H3>6.5 How to Submit a Warranty Claim</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s65Intro}{" "}
                  You can reach us through our{" "}
                  <Link
                    href="/contacts"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                  >
                    contact page
                  </Link>
                  .
                </p>
                <MethodList items={warrantyMethods} />
              </div>
              <div>
                <H3>6.6 Faulty or Defective Accessories</H3>
                <Prose paragraphs={accessories} className="mt-2" />
              </div>
            </div>
          </section>

          {/* 7. Refund Processing */}
          <section>
            <H2>7. Refund Processing: Timeframes and Methods</H2>
            <Prose paragraphs={s7Intro} className="mt-4" />
            <div className="mt-6 space-y-6">
              <div>
                <H3>7.1 Refund Timeframes by Payment Method</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s71Intro}
                </p>
                <PolicyTable
                  headers={refundTimeframeTable.headers}
                  rows={refundTimeframeTable.rows}
                  className="mt-4"
                />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {s71Note}
                </p>
              </div>
              <div>
                <H3>7.2 Late or Missing Refunds</H3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s72Intro}
                </p>
                <Bullets items={lateRefundSteps} className="mt-3" />
              </div>
            </div>
          </section>

          {/* 8. General Conditions */}
          <section>
            <H2>8. General Conditions</H2>
            <div className="mt-4 space-y-6">
              <div>
                <H3>
                  8.1 Faulty Items on Arrival: Dead on Arrival (DOA) and Transit
                  Damage
                </H3>
                <Prose paragraphs={s81} className="mt-2" />
              </div>
              <div>
                <H3>8.2 Items Not Eligible for Return</H3>
                <Bullets items={notEligible} className="mt-3" />
              </div>
            </div>
          </section>

          {/* 9. Contact Us */}
          <section>
            <H2>9. Contact Us</H2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {s9Intro}
            </p>
            <ContactList rows={returnsContactRows} className="mt-6" />
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              For our full complaints procedure, including escalation options and
              alternative dispute resolution, please refer to our{" "}
              <Link
                href="/complaints"
                className="rounded-sm font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                Complaints Policy page
              </Link>{" "}
              at localhost:3000/complaints.
            </p>
          </section>

          {/* 10. Model Cancellation Form */}
          <section>
            <H2>10. Model Cancellation Form</H2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {modelFormIntro}
            </p>
            <pre className="mt-6 overflow-x-auto rounded-xl border border-border bg-muted/40 p-5 font-mono text-xs leading-relaxed text-foreground">
              {modelForm}
            </pre>
          </section>

          {/* 11. Legal Framework */}
          <section>
            <H2>11. Legal Framework</H2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {legalIntro}
            </p>
            <PolicyTable
              headers={legalTable.headers}
              rows={legalTable.rows}
              className="mt-4"
            />
          </section>

          {/* 12. FAQ */}
          <section>
            <H2>12. Frequently Asked Questions</H2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The questions below cover the most common queries about our
              returns, refunds, and cancellation process. They are based on the
              full policy above; refer to the relevant section number for full
              details.
            </p>
            <Faq items={returnsFaqs} className="mt-6" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default ReturnsPolicyPage;