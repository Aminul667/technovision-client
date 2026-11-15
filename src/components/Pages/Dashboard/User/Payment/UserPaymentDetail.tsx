import { TOrderStatus, TUserPaymentDetail } from "@/types/order.type";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  FileText,
  MapPin,
  Package,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CopyButton from "./CopyButton";
import { RefundBadge, RefundSummaryLine } from "../../RefundIndicators";
import InvoiceViewer from "../../InvoiceViewer";
import { VAT_INCLUDED_LABEL, vatIncludedIn } from "@/lib/vat";

const STATUS_STYLES: Record<TOrderStatus, string> = {
  PENDING: "bg-warning/10 text-warning ring-1 ring-warning/20",
  PAID: "bg-success/10 text-success ring-1 ring-success/20",
  SHIPPED: "bg-primary/10 text-primary ring-1 ring-primary/20",
  COMPLETED: "bg-primary/10 text-primary ring-1 ring-primary/20",
  CANCELLED: "bg-destructive/10 text-destructive ring-1 ring-destructive/20",
  REFUNDED: "bg-muted text-foreground ring-1 ring-border",
};

const STATUS_DOT: Record<TOrderStatus, string> = {
  PENDING: "bg-warning",
  PAID: "bg-success",
  SHIPPED: "bg-primary",
  COMPLETED: "bg-primary",
  CANCELLED: "bg-destructive",
  REFUNDED: "bg-muted-foreground/60",
};

const TIMELINE_STEPS: {
  label: string;
  icon: typeof Package;
  pending: string;
}[] = [
  { label: "Order Placed", icon: FileText, pending: "Pending" },
  { label: "Payment Succeeded", icon: ShieldCheck, pending: "Awaiting payment" },
  { label: "Shipped", icon: Truck, pending: "Not yet shipped" },
  { label: "Delivered", icon: PackageCheck, pending: "Not yet delivered" },
];

const STATUS_TO_STEP: Record<TOrderStatus, number> = {
  PENDING: 0,
  PAID: 1,
  SHIPPED: 2,
  COMPLETED: 3,
  CANCELLED: -1,
  REFUNDED: -1,
};

const formatDateTime = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

const formatCurrency = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount);

const StatusBadge = ({ status }: { status: TOrderStatus }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}
  >
    <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]}`} />
    {status.charAt(0) + status.slice(1).toLowerCase()}
  </span>
);

const StripeStatusBadge = ({ status }: { status: string }) => (
  <span
    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${
      status === "succeeded"
        ? "bg-success/5 text-success ring-1 ring-success/20"
        : "bg-warning/5 text-warning ring-1 ring-warning/20"
    }`}
  >
    {status}
  </span>
);

const UserPaymentDetail = ({ payment }: { payment: TUserPaymentDetail }) => {
  const currency = (payment.stripe?.currency ?? "GBP").toUpperCase();

  const subtotal = payment.orderItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  const totalDiscount = payment.orderItems.reduce(
    (sum, item) => sum + item.discount * item.quantity,
    0,
  );
  const itemsCount = payment.orderItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  const cancelled =
    payment.status === "CANCELLED" || payment.status === "REFUNDED";
  const currentStepIndex = STATUS_TO_STEP[payment.status];
  const stepDates: (string | null)[] = [
    payment.createdAt,
    payment.paidAt,
    payment.shippedAt,
    null,
  ];

  const hasDelivery =
    !!payment.shippedAt ||
    !!payment.trackingNumber ||
    !!payment.deliveryType ||
    !!payment.carrier;

  const pm = payment.stripe?.paymentMethod;

  return (
    <div className="space-y-6 pb-10">
      <Link
        href="/dashboard/payments"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Payments
      </Link>

      {/* Hero: Payment card + Delivery card */}
      <div
        className={`grid grid-cols-1 items-start gap-6 ${
          hasDelivery ? "lg:grid-cols-3" : ""
        }`}
      >
        {/* Payment card */}
        <section
          className={`overflow-hidden rounded-2xl border border-border bg-card shadow-sm ${
            hasDelivery ? "lg:col-span-2" : ""
          }`}
        >
          <div className="space-y-5 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-bold leading-tight text-foreground sm:text-[28px]">
                    Payment {payment.orderNumber}
                  </h1>
                  <StatusBadge status={payment.status} />
                  <RefundBadge {...payment} />
                </div>
                <div className="flex items-start gap-1.5 text-sm text-muted-foreground">
                  <span className="shrink-0">Payment ID:</span>
                  <span className="font-mono break-all text-foreground">
                    {payment.id}
                  </span>
                  <CopyButton value={payment.id} label="Payment ID" />
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-1 pt-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    Placed on: {formatDateTime(payment.createdAt)}
                  </span>
                  {payment.paidAt && (
                    <span className="inline-flex items-center gap-1.5 text-success">
                      <Clock className="h-4 w-4" />
                      Paid on: {formatDateTime(payment.paidAt)}
                    </span>
                  )}
                </div>
              </div>

              {payment.paidAt && (
                <InvoiceViewer
                  orderId={payment.id}
                  orderNumber={payment.orderNumber}
                  scope="user"
                />
              )}
            </div>

            {/* Stat strip */}
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-muted sm:grid-cols-3 lg:grid-cols-5">
              <StatCell label="Total Amount">
                <span className="text-lg font-bold text-foreground">
                  {formatCurrency(payment.total, currency)}{" "}
                  <span className="text-xs font-medium text-muted-foreground">
                    {currency}
                  </span>
                </span>
                <RefundSummaryLine
                  total={payment.total}
                  refundedAmount={payment.refundedAmount}
                  className="mt-0.5"
                />
              </StatCell>
              <StatCell label="Payment Status">
                <div className="flex flex-wrap gap-1.5">
                  <StatusBadge status={payment.status} />
                  <RefundBadge {...payment} size="sm" />
                </div>
              </StatCell>
              <StatCell label="Payment Method">
                {pm ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    <span className="uppercase">{pm.brand ?? "Card"}</span>
                    <span className="text-muted-foreground">••••</span>
                    {pm.last4 ?? "••••"}
                  </span>
                ) : (
                  <span className="text-sm text-muted-foreground">—</span>
                )}
              </StatCell>
              <StatCell label="Stripe Status">
                {payment.stripe ? (
                  <StripeStatusBadge status={payment.stripe.status} />
                ) : (
                  <span className="text-sm text-muted-foreground">—</span>
                )}
              </StatCell>
              <StatCell label="Items">
                <span className="text-lg font-bold text-foreground">
                  {itemsCount}
                </span>
              </StatCell>
            </div>
          </div>
        </section>

        {/* Delivery card */}
        {hasDelivery && (
          <Section
            title="Delivery Information"
            icon={Truck}
            className="lg:col-span-1"
          >
            <dl className="space-y-0.5">
              <InfoRow label="Delivery Type">
                <span className="capitalize">
                  {payment.deliveryType || "—"}
                </span>
              </InfoRow>
              <InfoRow label="Carrier">{payment.carrier || "—"}</InfoRow>
              {payment.trackingNumber && (
                <InfoRow label="Tracking Number">
                  <span className="inline-flex min-w-0 items-start gap-1">
                    <span className="font-mono text-xs break-all">
                      {payment.trackingNumber}
                    </span>
                    <CopyButton
                      value={payment.trackingNumber}
                      label="Tracking number"
                    />
                  </span>
                </InfoRow>
              )}
              {payment.trackingLink && (
                <InfoRow label="Tracking Link">
                  <a
                    href={payment.trackingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-primary hover:text-primary/80 hover:underline"
                  >
                    Track Order
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </InfoRow>
              )}
              <InfoRow label="Shipped At">
                {formatDateTime(payment.shippedAt)}
              </InfoRow>
            </dl>
          </Section>
        )}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        {/* Left */}
        <div className="space-y-6 lg:col-span-2">
          {/* Order Items */}
          <Section
            title="Order Items"
            icon={Package}
            count={payment.orderItems.length}
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <th className="pb-3 pr-4 font-semibold">Product</th>
                    <th className="px-4 pb-3 font-semibold">SKU</th>
                    <th className="px-4 pb-3 text-right font-semibold">
                      Unit Price
                    </th>
                    <th className="px-4 pb-3 text-center font-semibold">Qty</th>
                    <th className="pb-3 pl-4 text-right font-semibold">
                      Final Price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {payment.orderItems.map((item) => {
                    const productTitle =
                      item.variant?.product?.title ?? item.productName;
                    const lineTotal = item.finalPrice;
                    const attrText = Object.entries(item.attributes ?? {})
                      .filter(
                        ([key, value]) =>
                          value && key !== "colorCode" && key !== "colorName",
                      )
                      .map(([key, value]) => `${key}: ${value}`);
                    const colorName = item.attributes?.colorName;
                    const colorCode = item.attributes?.colorCode;

                    return (
                      <tr key={item.id} className="align-top">
                        <td className="py-4 pr-4">
                          <div className="flex gap-3">
                            <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border bg-muted/50">
                              {item.image ? (
                                <Image
                                  src={item.image}
                                  alt={item.productName}
                                  fill
                                  sizes="56px"
                                  className="object-cover"
                                />
                              ) : (
                                <div className="flex size-full items-center justify-center">
                                  <Package className="size-6 text-muted-foreground" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              {item.variant?.product?.slug ? (
                                <Link
                                  href={`/products/${item.variant.product.slug}/${item.variant.product.id}`}
                                  className="text-sm font-semibold text-foreground hover:text-primary hover:underline"
                                >
                                  {productTitle}
                                </Link>
                              ) : (
                                <p className="text-sm font-semibold text-foreground">
                                  {productTitle}
                                </p>
                              )}
                              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                                {colorName && (
                                  <span className="inline-flex items-center gap-1">
                                    {colorCode && (
                                      <span
                                        className="h-2.5 w-2.5 rounded-full border border-border"
                                        style={{ backgroundColor: colorCode }}
                                      />
                                    )}
                                    Color: {colorName}
                                  </span>
                                )}
                                {attrText.map((t) => (
                                  <span key={t}>{t}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-muted-foreground">
                          {item.sku}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-right text-foreground">
                          £{item.unitPrice.toFixed(2)}
                        </td>
                        <td className="px-4 py-4 text-center text-foreground">
                          {item.quantity}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 text-right font-semibold text-foreground">
                          £{lineTotal.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm sm:ml-auto sm:max-w-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-medium text-foreground">
                  {formatCurrency(subtotal, currency)}
                </span>
              </div>
              {/* 20% of the subtotal — shown for information, not deducted */}
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{VAT_INCLUDED_LABEL}</span>
                <span>{formatCurrency(vatIncludedIn(subtotal), currency)}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between text-muted-foreground">
                  <span>Discount</span>
                  <span className="font-medium text-success">
                    − {formatCurrency(totalDiscount, currency)}
                  </span>
                </div>
              )}
              <div
                className={`flex justify-between pt-2 border-t border-border ${
                payment.refundedAmount > 0
                  ? "text-foreground font-medium"
                  : "font-bold text-foreground text-base"
              }`}
              >
                <span>{payment.refundedAmount > 0 ? "Order Total" : "Total"}</span>
                <span>
                  {formatCurrency(payment.total, currency)}{" "}
                  <span className="text-xs font-medium text-muted-foreground">
                    {currency}
                  </span>
                </span>
              </div>
              {payment.refundedAmount > 0 && (
                <>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Refunded</span>
                    <span className="font-medium text-destructive">
                      − {formatCurrency(payment.refundedAmount, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 text-base font-bold text-foreground">
                    <span>Net Paid</span>
                    <span>
                      {formatCurrency(
                        Math.max(0, payment.total - payment.refundedAmount),
                        currency,
                      )}
                    </span>
                  </div>
                </>
              )}
            </div>
          </Section>

          {/* Order Timeline */}
          <Section title="Order Timeline" icon={Clock}>
            <div className="flex items-start justify-between gap-2">
              {TIMELINE_STEPS.map((step, idx) => {
                const reached =
                  !cancelled &&
                  currentStepIndex >= 0 &&
                  idx <= currentStepIndex;
                const date = stepDates[idx];
                return (
                  <div
                    key={step.label}
                    className="flex min-w-0 flex-1 items-start"
                  >
                    <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors ${
                          reached
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-card text-muted-foreground/60"
                        }`}
                      >
                        {reached ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <span className="h-2 w-2 rounded-full bg-muted" />
                        )}
                      </div>
                      <p
                        className={`mt-2 text-xs font-semibold ${
                          reached ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {reached
                          ? date
                            ? formatDateTime(date)
                            : "Completed"
                          : step.pending}
                      </p>
                    </div>
                    {idx < TIMELINE_STEPS.length - 1 && (
                      <div
                        className={`mx-1 mt-4 h-0.5 flex-1 transition-colors sm:mx-2 ${
                          reached && idx < currentStepIndex && !cancelled
                            ? "bg-primary"
                            : "bg-muted"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
            {cancelled && (
              <p className="mt-3 text-center text-xs font-medium text-destructive">
                Payment was {payment.status.toLowerCase()}
              </p>
            )}
          </Section>

          {/* Addresses */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Section
              title="Shipping Address"
              icon={MapPin}
              className="h-full"
              action={
                payment.billingSameAsShipping ? (
                  <span className="inline-flex items-center rounded-full bg-success/5 px-2 py-0.5 text-xs font-medium text-success ring-1 ring-success/20">
                    Same as billing
                  </span>
                ) : undefined
              }
            >
              <address className="space-y-1 text-sm not-italic leading-relaxed text-foreground">
                <p>{payment.shippingStreet}</p>
                <p>
                  {payment.shippingCity}, {payment.shippingPostalCode}
                </p>
                <p>{payment.shippingCountry}</p>
                {payment.contactNumber && (
                  <p className="flex items-center gap-2 pt-1">
                    <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
                    {payment.contactNumber}
                  </p>
                )}
              </address>
            </Section>

            <Section
              title="Billing Address"
              icon={CreditCard}
              className="h-full"
            >
              {payment.billingSameAsShipping ? (
                <p className="text-sm italic text-muted-foreground">
                  Same as shipping address
                </p>
              ) : (
                <address className="space-y-1 text-sm not-italic leading-relaxed text-foreground">
                  <p>{payment.billingStreet}</p>
                  <p>
                    {payment.billingCity}, {payment.billingPostalCode}
                  </p>
                  <p>{payment.billingCountry}</p>
                </address>
              )}
            </Section>
          </div>
        </div>

        {/* Right: Stripe Payment Details */}
        <div className="lg:col-span-1">
          <Section
            title="Payment Details"
            icon={Wallet}
            action={
              payment.stripe ? (
                <StripeStatusBadge status={payment.stripe.status} />
              ) : undefined
            }
          >
            {payment.stripe ? (
              <div className="space-y-4">
                <dl className="space-y-0.5">
                  <InfoRow label="Amount">
                    {formatCurrency(payment.stripe.amount, currency)}
                  </InfoRow>
                  <InfoRow label="Currency">{currency}</InfoRow>
                  <InfoRow label="Status">
                    <StripeStatusBadge status={payment.stripe.status} />
                  </InfoRow>
                  <InfoRow label="Paid On">
                    {formatDateTime(payment.stripe.createdAt)}
                  </InfoRow>
                  {/* Stripe only sets `refunded` for FULL refunds, so use the
                      refunded amount to also surface partial refunds. */}
                  <InfoRow label="Refunded">
                    {payment.stripe.refunded
                      ? "Yes (full)"
                      : payment.stripe.amountRefunded > 0
                        ? "Yes (partial)"
                        : "No"}
                  </InfoRow>
                  {payment.stripe.amountRefunded > 0 && (
                    <>
                      <InfoRow label="Amount Refunded">
                        {formatCurrency(payment.stripe.amountRefunded, currency)}
                      </InfoRow>
                      <InfoRow label="Net Amount">
                        {formatCurrency(
                          payment.stripe.amount - payment.stripe.amountRefunded,
                          currency
                        )}
                      </InfoRow>
                    </>
                  )}
                  {payment.stripe.receiptUrl && (
                    <InfoRow label="Receipt">
                      <a
                        href={payment.stripe.receiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:text-primary/80 hover:underline"
                      >
                        View Receipt
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </InfoRow>
                  )}
                </dl>

                {pm && (
                  <div className="rounded-lg border border-border p-3">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Payment Method
                    </p>
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <span className="uppercase">{pm.brand ?? "Card"}</span>
                      <span className="text-muted-foreground">••••</span>
                      {pm.last4 ?? "••••"}
                    </div>
                    <dl className="space-y-0.5">
                      <InfoRow label="Expiry">
                        {pm.expMonth
                          ? String(pm.expMonth).padStart(2, "0")
                          : "--"}{" "}
                        / {pm.expYear ?? "----"}
                      </InfoRow>
                    </dl>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-warning/20 bg-warning/5 p-3 text-sm">
                <p className="font-semibold text-warning">
                  Payment details unavailable
                </p>
                <p className="mt-1 text-warning">
                  {payment.stripeError ??
                    "Details could not be loaded for this payment."}
                </p>
              </div>
            )}
          </Section>
        </div>
      </div>
    </div>
  );
};

const Section = ({
  title,
  icon: Icon,
  count,
  action,
  className = "",
  children,
}: {
  title: string;
  icon: typeof Package;
  count?: number;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) => (
  <section
    className={`flex flex-col rounded-xl border border-border bg-card shadow-sm ${className}`}
  >
    <header className="flex items-center justify-between border-b border-border px-5 py-4">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/5">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <h2 className="text-sm font-semibold text-foreground">
          {title}
          {typeof count === "number" && (
            <span className="font-normal text-muted-foreground"> ({count})</span>
          )}
        </h2>
      </div>
      {action}
    </header>
    <div className="px-5 py-4">{children}</div>
  </section>
);

const StatCell = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="min-w-[110px] bg-card px-4 py-3">
    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
      {label}
    </p>
    <div className="mt-1.5">{children}</div>
  </div>
);

const InfoRow = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-center justify-between gap-3 py-2">
    <dt className="shrink-0 text-sm text-muted-foreground">{label}</dt>
    <dd className="min-w-0 text-right text-sm font-medium text-foreground">
      {children}
    </dd>
  </div>
);

export default UserPaymentDetail;