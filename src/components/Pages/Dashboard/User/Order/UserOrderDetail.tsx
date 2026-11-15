import { TOrderDetail, TOrderStatus } from "@/types/order.type";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FileText,
  Hash,
  MapPin,
  MessageSquareText,
  Package,
  PackageCheck,
  Phone,
  PoundSterling,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CopyButton from "./CopyButton";
import { formatGBP, VAT_INCLUDED_LABEL, vatIncludedIn } from "@/lib/vat";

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
  { label: "Placed", icon: FileText, pending: "Pending" },
  { label: "Paid", icon: ShieldCheck, pending: "Awaiting payment" },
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

const StatusBadge = ({ status }: { status: TOrderStatus }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}
  >
    <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]}`} />
    {status.charAt(0) + status.slice(1).toLowerCase()}
  </span>
);

const PartiallyRefundedBadge = () => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning ring-1 ring-warning/20">
    <span className="h-1.5 w-1.5 rounded-full bg-warning" />
    Partially refunded
  </span>
);

const UserOrderDetail = ({ order }: { order: TOrderDetail }) => {
  const subtotal = order.orderItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );
  const totalDiscount = order.orderItems.reduce(
    (sum, item) => sum + item.discount * item.quantity,
    0,
  );
  const itemsCount = order.orderItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  const cancelled =
    order.status === "CANCELLED" || order.status === "REFUNDED";
  const currentStepIndex = STATUS_TO_STEP[order.status];
  const stepDates: (string | null)[] = [
    order.createdAt,
    order.paidAt,
    order.shippedAt,
    null,
  ];

  const hasDelivery =
    !!order.shippedAt ||
    !!order.trackingNumber ||
    !!order.deliveryType ||
    !!order.carrier;

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const withinReturnWindow = new Date(order.createdAt) >= sixMonthsAgo;

  return (
    <div className="space-y-6 pb-10">
      <Link
        href="/dashboard/orders"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Orders
      </Link>

      {/* Hero */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold leading-tight text-foreground sm:text-[28px]">
                  Order {order.orderNumber}
                </h1>
                <StatusBadge status={order.status} />
                {order.refundedAmount > 0 && order.status !== "REFUNDED" && (
                  <PartiallyRefundedBadge />
                )}
              </div>
              <div className="flex items-start gap-1.5 text-sm text-muted-foreground">
                <span className="shrink-0">Order ID:</span>
                <span className="font-mono break-all text-foreground">
                  {order.id}
                </span>
                <CopyButton value={order.id} label="Order ID" />
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-1 pt-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  Placed on: {formatDateTime(order.createdAt)}
                </span>
                {order.paidAt && (
                  <span className="inline-flex items-center gap-1.5 text-success">
                    <CheckCircle2 className="h-4 w-4" />
                    Paid on: {formatDateTime(order.paidAt)}
                  </span>
                )}
              </div>
            </div>

            {/* Stat box */}
            <div className="grid shrink-0 grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-muted">
              <StatCell label="Order Total">
                <span className="inline-flex items-center gap-0.5 text-lg font-bold text-foreground">
                  <PoundSterling className="h-4 w-4" />
                  {order.total.toFixed(2)}
                </span>
              </StatCell>
              <StatCell label="Items">
                <span className="text-lg font-bold text-foreground">
                  {itemsCount}
                </span>
              </StatCell>
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-xl border border-border bg-muted/50 px-4 py-5 sm:px-6">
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
                Order was {order.status.toLowerCase()}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        {/* Left */}
        <div className="space-y-6 lg:col-span-2">
          {/* Order Items */}
          <Section
            title="Order Items"
            icon={Package}
            count={order.orderItems.length}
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
                  {order.orderItems.map((item) => {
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
                              <p className="text-sm font-semibold text-foreground">
                                {item.productName}
                              </p>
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

            {/* Message from the shop */}
            {order.customerNote && (
              <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-3">
                <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                  <MessageSquareText className="size-3.5" />
                  Note from Techno Vision
                </p>
                <p className="whitespace-pre-wrap text-sm text-foreground">
                  {order.customerNote}
                </p>
              </div>
            )}

            {/* Device serials, once the shop has recorded them */}
            {order.serials && order.serials.length > 0 && (
              <div className="mt-4 rounded-lg border border-border bg-muted/40 p-3">
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <Hash className="size-3.5" />
                  Serial
                </p>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
                  {order.serials.map((s) => (
                    <div
                      key={s.key}
                      className="flex min-w-0 items-center justify-between gap-3"
                    >
                      <dt className="shrink-0 text-sm text-muted-foreground">
                        {s.key}
                      </dt>
                      <dd className="inline-flex min-w-0 items-start gap-1 text-sm font-medium text-foreground">
                        <span className="break-all font-mono">{s.value}</span>
                        <CopyButton value={s.value} label={s.key} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Summary */}
            <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm sm:ml-auto sm:max-w-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-medium text-foreground">
                  £{subtotal.toFixed(2)}
                </span>
              </div>
              {/* 20% of the subtotal — shown for information, not deducted */}
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{VAT_INCLUDED_LABEL}</span>
                <span>{formatGBP(vatIncludedIn(subtotal))}</span>
              </div>
              {totalDiscount > 0 && (
                <div className="flex justify-between text-muted-foreground">
                  <span>Discount</span>
                  <span className="font-medium text-success">
                    − £{totalDiscount.toFixed(2)}
                  </span>
                </div>
              )}
              <div
                className={`flex justify-between pt-2 border-t border-border ${
                order.refundedAmount > 0
                  ? "text-foreground font-medium"
                  : "font-bold text-foreground text-base"
              }`}
              >
                <span>Order Total</span>
                <span className="inline-flex items-center gap-0.5">
                  <PoundSterling className="h-4 w-4 text-muted-foreground" />
                  {order.total.toFixed(2)}
                </span>
              </div>
              {order.refundedAmount > 0 && (
                <>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Refunded</span>
                    <span className="font-medium text-destructive">
                      − £{order.refundedAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 text-base font-bold text-foreground">
                    <span>Net Paid</span>
                    <span className="inline-flex items-center gap-0.5">
                      <PoundSterling className="h-4 w-4 text-muted-foreground" />
                      {Math.max(0, order.total - order.refundedAmount).toFixed(2)}
                    </span>
                  </div>
                </>
              )}
            </div>
          </Section>

          {/* Addresses */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Section
              title="Shipping Address"
              icon={MapPin}
              className="h-full"
              action={
                order.billingSameAsShipping ? (
                  <span className="inline-flex items-center rounded-full bg-success/5 px-2 py-0.5 text-xs font-medium text-success ring-1 ring-success/20">
                    Same as billing
                  </span>
                ) : undefined
              }
            >
              <address className="space-y-1 text-sm not-italic leading-relaxed text-foreground">
                <p>{order.shippingStreet}</p>
                <p>
                  {order.shippingCity}, {order.shippingPostalCode}
                </p>
                <p>{order.shippingCountry}</p>
                {order.contactNumber && (
                  <p className="flex items-center gap-2 pt-1">
                    <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
                    {order.contactNumber}
                  </p>
                )}
              </address>
            </Section>

            <Section title="Billing Address" icon={CreditCard} className="h-full">
              {order.billingSameAsShipping ? (
                <p className="text-sm italic text-muted-foreground">
                  Same as shipping address
                </p>
              ) : (
                <address className="space-y-1 text-sm not-italic leading-relaxed text-foreground">
                  <p>{order.billingStreet}</p>
                  <p>
                    {order.billingCity}, {order.billingPostalCode}
                  </p>
                  <p>{order.billingCountry}</p>
                </address>
              )}
            </Section>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-6">
          <Section title="Payment" icon={ShieldCheck}>
            <dl className="space-y-0.5">
              <InfoRow label="Status">
                <StatusBadge status={order.status} />
              </InfoRow>
              <InfoRow label="Payment Intent">
                {order.paymentIntentId ? (
                  <span className="inline-flex min-w-0 items-start gap-1">
                    <span className="font-mono text-xs break-all">
                      {order.paymentIntentId}
                    </span>
                    <CopyButton
                      value={order.paymentIntentId}
                      label="Payment intent"
                    />
                  </span>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </InfoRow>
              <InfoRow label="Paid At">{formatDateTime(order.paidAt)}</InfoRow>
            </dl>
          </Section>

          {hasDelivery && (
            <Section title="Delivery Information" icon={Truck}>
              <dl className="space-y-0.5">
                <InfoRow label="Delivery Type">
                  <span className="capitalize">
                    {order.deliveryType || "—"}
                  </span>
                </InfoRow>
                <InfoRow label="Carrier">{order.carrier || "—"}</InfoRow>
                {order.trackingNumber && (
                  <InfoRow label="Tracking Number">
                    <span className="inline-flex min-w-0 items-start gap-1">
                      <span className="font-mono text-xs break-all">
                        {order.trackingNumber}
                      </span>
                      <CopyButton
                        value={order.trackingNumber}
                        label="Tracking number"
                      />
                    </span>
                  </InfoRow>
                )}
                {order.trackingLink && (
                  <InfoRow label="Tracking Link">
                    <a
                      href={order.trackingLink}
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
                  {formatDateTime(order.shippedAt)}
                </InfoRow>
              </dl>
            </Section>
          )}
        </div>
      </div>

      {/* Returns help (only within 6 months of placing the order) */}
      {withinReturnWindow && (
        <div className="rounded-xl border border-primary/10 bg-primary/5 px-5 py-4 text-center text-sm text-muted-foreground">
          Want to return an item or ask about a refund?{" "}
          <Link
            href="/contacts"
            className="font-medium text-primary hover:text-primary/80 hover:underline"
          >
            Get in touch via our contact form
          </Link>{" "}
          and we&apos;ll help you out.
        </div>
      )}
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
  <div className="bg-card px-4 py-3 min-w-[110px]">
    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
      {label}
    </p>
    <div className="mt-1">{children}</div>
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

export default UserOrderDetail;