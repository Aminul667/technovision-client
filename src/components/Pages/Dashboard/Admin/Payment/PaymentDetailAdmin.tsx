import { TAdminPaymentDetail, TOrderStatus } from "@/types/order.type";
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
  RotateCcw,
  User as UserIcon,
  Wallet,
} from "lucide-react";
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

const RISK_STYLES: Record<string, string> = {
  normal: "bg-success/5 text-success ring-1 ring-success/20",
  elevated: "bg-warning/5 text-warning ring-1 ring-warning/20",
  highest: "bg-destructive/5 text-destructive ring-1 ring-destructive/20",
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
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[status]}`}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[status]}`} />
    {status.charAt(0) + status.slice(1).toLowerCase()}
  </span>
);

const StripeStatusBadge = ({ status }: { status: string }) => (
  <span
    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
      status === "succeeded"
        ? "bg-success/5 text-success ring-1 ring-success/20"
        : "bg-warning/5 text-warning ring-1 ring-warning/20"
    }`}
  >
    {status}
  </span>
);

const TIMELINE_STEPS: {
  label: string;
  icon: typeof Package;
  pending: string;
}[] = [
  { label: "Order Placed", icon: FileText, pending: "Pending" },
  {
    label: "Payment Succeeded",
    icon: ShieldCheck,
    pending: "Awaiting payment",
  },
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

const PaymentDetailAdmin = ({ payment }: { payment: TAdminPaymentDetail }) => {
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
      {/* Back link */}
      <Link
        href="/admin-dashboard/payments"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors print:hidden"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Payments
      </Link>

      {/* Hero: Payment card + Delivery card */}
      <div
        className={`grid grid-cols-1 gap-6 items-start ${
          hasDelivery ? "lg:grid-cols-3" : ""
        }`}
      >
        {/* Payment card */}
        <section
          className={`bg-card border border-border rounded-2xl shadow-sm overflow-hidden ${
            hasDelivery ? "lg:col-span-2" : ""
          }`}
        >
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl sm:text-[28px] font-bold text-foreground leading-tight">
                    Payment {payment.orderNumber}
                  </h1>
                  <StatusBadge status={payment.status} />
                  <RefundBadge {...payment} />
                </div>
                <div className="flex items-start gap-1.5 text-sm text-muted-foreground">
                  <span className="shrink-0">Payment ID:</span>
                  <span className="font-mono text-foreground break-all">
                    {payment.id}
                  </span>
                  <CopyButton value={payment.id} label="Payment ID" />
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-1 pt-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    Placed on: {formatDateTime(payment.createdAt)}
                  </span>
                  {payment.paidAt && (
                    <span className="inline-flex items-center gap-1.5 text-success">
                      <Clock className="w-4 h-4" />
                      Paid on: {formatDateTime(payment.paidAt)}
                    </span>
                  )}
                </div>
              </div>

              {payment.paidAt && (
                <InvoiceViewer
                  orderId={payment.id}
                  orderNumber={payment.orderNumber}
                  scope="admin"
                />
              )}
            </div>

            {/* Stat strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-muted rounded-xl border border-border overflow-hidden">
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
                  <span className="inline-flex items-start gap-1 min-w-0">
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
                    className="inline-flex items-center gap-1 text-primary hover:text-primary/80 hover:underline font-medium"
                  >
                    Track Order
                    <ExternalLink className="w-3.5 h-3.5" />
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
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:items-start">
        {/* Left content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Refund history (only when money has been refunded) */}
          {(payment.refunds.length > 0 || payment.refundedAmount > 0) && (
            <Section
              title="Refund History"
              icon={RotateCcw}
              count={payment.refunds.length}
              action={
                <span className="text-xs text-muted-foreground">
                  {formatCurrency(payment.refundedAmount, currency)} of{" "}
                  {formatCurrency(payment.total, currency)} refunded
                </span>
              }
            >
              {payment.refunds.length > 0 ? (
                <ul className="space-y-3">
                  {payment.refunds.map((refund) => (
                    <li
                      key={refund.id}
                      className="p-4 bg-destructive/5 border border-destructive/10 rounded-lg"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-linear-to-br from-destructive to-warning flex items-center justify-center text-white shrink-0">
                          <RotateCcw className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-foreground">
                              {formatCurrency(refund.amount, currency)} refunded
                              by {refund.authorName}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatDateTime(refund.createdAt)}
                            </p>
                          </div>
                          {refund.reason && (
                            <p className="mt-1 text-sm text-foreground whitespace-pre-wrap">
                              {refund.reason}
                            </p>
                          )}
                          {refund.stripeRefundId && (
                            <p className="mt-1.5 text-xs text-muted-foreground inline-flex items-start gap-1 min-w-0">
                              <span className="shrink-0">Stripe refund:</span>
                              <CopyableId
                                value={refund.stripeRefundId}
                                label="Stripe refund ID"
                              />
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {formatCurrency(payment.refundedAmount, currency)} has been
                  refunded, but no individual refund records were found.
                </p>
              )}
            </Section>
          )}

          {/* Customer | Shipping | Billing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            <Section
              title="Customer"
              icon={UserIcon}
              className="h-full"
              action={
                <Link
                  href={`/admin-dashboard/order/${payment.id}`}
                  aria-label="View full order details"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
              }
            >
              <div className="flex items-center gap-3">
                {payment.user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={payment.user.image}
                    alt={payment.user.name}
                    className="w-12 h-12 rounded-full object-cover border border-border"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-linear-to-br from-primary to-success flex items-center justify-center text-white text-base font-semibold">
                    {payment.user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {payment.user.name}
                  </p>
                  <a
                    href={`mailto:${payment.user.email}`}
                    className="text-xs text-muted-foreground hover:text-primary hover:underline truncate block"
                  >
                    {payment.user.email}
                  </a>
                  {payment.contactNumber && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {payment.contactNumber}
                    </p>
                  )}
                </div>
              </div>
              <Link
                href={`/admin-dashboard/order/${payment.id}`}
                className="mt-4 w-full inline-flex items-center justify-center gap-1.5 h-9 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted/50 hover:border-border transition-colors"
              >
                View full order details
              </Link>
            </Section>

            <Section
              title="Shipping Address"
              icon={MapPin}
              className="h-full"
              action={
                payment.billingSameAsShipping ? (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-success/5 text-success ring-1 ring-success/20">
                    Same as billing
                  </span>
                ) : undefined
              }
            >
              <address className="not-italic text-sm text-foreground leading-relaxed space-y-1">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  {payment.shippingStreet}
                </p>
                <p className="flex items-start gap-2">
                  <span className="w-4 shrink-0" />
                  {payment.shippingCity}, {payment.shippingPostalCode}
                </p>
                <p className="flex items-start gap-2">
                  <span className="w-4 shrink-0" />
                  {payment.shippingCountry}
                </p>
                {payment.contactNumber && (
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                    {payment.contactNumber}
                  </p>
                )}
              </address>
            </Section>

            <Section
              title="Billing Address"
              icon={CreditCard}
              className="h-full"
              action={
                payment.billingSameAsShipping ? (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-success/5 text-success ring-1 ring-success/20">
                    Same as shipping
                  </span>
                ) : undefined
              }
            >
              {payment.billingSameAsShipping ? (
                <p className="text-sm text-muted-foreground italic">
                  Same as shipping address
                </p>
              ) : (
                <address className="not-italic text-sm text-foreground leading-relaxed space-y-1">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                    {payment.billingStreet}
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="w-4 shrink-0" />
                    {payment.billingCity}, {payment.billingPostalCode}
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="w-4 shrink-0" />
                    {payment.billingCountry}
                  </p>
                </address>
              )}
            </Section>
          </div>

          {/* Order Items */}
          <Section
            title="Order Items"
            icon={Package}
            count={payment.orderItems.length}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide border-b border-border">
                    <th className="pb-3 pr-4 font-semibold">Product</th>
                    <th className="pb-3 px-4 font-semibold">SKU</th>
                    <th className="pb-3 px-4 font-semibold text-right">
                      Unit Price
                    </th>
                    <th className="pb-3 px-4 font-semibold text-center">Qty</th>
                    <th className="pb-3 px-4 font-semibold text-right">
                      Discount
                    </th>
                    <th className="pb-3 pl-4 font-semibold text-right">
                      Final Price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {payment.orderItems.map((item) => {
                    const productTitle =
                      item.variant?.product?.title ?? item.productName;
                    const productDeleted = item.variant?.product?.isDeleted;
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
                            {item.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={item.image}
                                alt={item.productName}
                                className="w-14 h-14 rounded-lg object-cover border border-border shrink-0"
                              />
                            ) : (
                              <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center shrink-0">
                                <Package className="w-6 h-6 text-muted-foreground" />
                              </div>
                            )}
                            <div className="min-w-0">
                              {item.variant?.product?.slug &&
                              !productDeleted ? (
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
                                        className="w-2.5 h-2.5 rounded-full border border-border"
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
                              {productDeleted && (
                                <p className="mt-1 text-xs text-destructive">
                                  Product deleted
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-xs text-muted-foreground whitespace-nowrap">
                          {item.sku}
                        </td>
                        <td className="py-4 px-4 text-right text-foreground whitespace-nowrap">
                          £{item.unitPrice.toFixed(2)}
                        </td>
                        <td className="py-4 px-4 text-center text-foreground">
                          {item.quantity}
                        </td>
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          {item.discount > 0 ? (
                            <span className="text-success">
                              −£{(item.discount * item.quantity).toFixed(2)}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">£0.00</span>
                          )}
                        </td>
                        <td className="py-4 pl-4 text-right font-semibold text-foreground whitespace-nowrap">
                          £{lineTotal.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="mt-4 pt-4 border-t border-border space-y-2 text-sm sm:ml-auto sm:max-w-xs">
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
              <div className="flex justify-between text-muted-foreground">
                <span>Discount</span>
                <span
                  className={
                    totalDiscount > 0
                      ? "font-medium text-success"
                      : "font-medium text-foreground"
                  }
                >
                  {totalDiscount > 0 ? "− " : ""}
                  {formatCurrency(totalDiscount, currency)}
                </span>
              </div>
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
                  <div className="flex justify-between font-bold text-foreground text-base pt-2 border-t border-border">
                    <span>Net Paid</span>
                    <span>
                      {formatCurrency(
                        Math.max(0, payment.total - payment.refundedAmount),
                        currency,
                      )}{" "}
                      <span className="text-xs font-medium text-muted-foreground">
                        {currency}
                      </span>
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
                    className="flex-1 flex items-start min-w-0"
                  >
                    <div className="flex flex-col items-center text-center flex-1 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                          reached
                            ? "bg-primary border-primary text-white"
                            : "bg-card border-border text-muted-foreground/60"
                        }`}
                      >
                        {reached ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-muted" />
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
                        className={`flex-1 h-0.5 mt-4 mx-1 sm:mx-2 transition-colors ${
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
              <p className="text-center text-xs text-destructive font-medium mt-3">
                Payment was {payment.status.toLowerCase()}
              </p>
            )}
          </Section>
        </div>

        {/* Right sidebar: Stripe Payment Details + Delivery */}
        <div className="lg:col-span-1 space-y-6">
          <Section
            title="Stripe Payment Details"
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
                  <InfoRow label="Payment Intent ID">
                    <CopyableId
                      value={payment.stripe.paymentIntentId}
                      label="Payment intent"
                    />
                  </InfoRow>
                  {payment.stripe.chargeId && (
                    <InfoRow label="Charge ID">
                      <CopyableId
                        value={payment.stripe.chargeId}
                        label="Charge ID"
                      />
                    </InfoRow>
                  )}
                  <InfoRow label="Amount">
                    {formatCurrency(payment.stripe.amount, currency)}
                  </InfoRow>
                  <InfoRow label="Currency">{currency}</InfoRow>
                  <InfoRow label="Status">
                    <StripeStatusBadge status={payment.stripe.status} />
                  </InfoRow>
                  <InfoRow label="Created">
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
                  {payment.stripeSessionId && (
                    <InfoRow label="Session ID">
                      <CopyableId
                        value={payment.stripeSessionId}
                        label="Session ID"
                      />
                    </InfoRow>
                  )}
                  {payment.stripe.receiptUrl && (
                    <InfoRow label="Receipt">
                      <a
                        href={payment.stripe.receiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary hover:text-primary/80 hover:underline font-medium"
                      >
                        View Receipt
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </InfoRow>
                  )}
                </dl>

                {/* Payment Method */}
                {pm && (
                  <div className="rounded-lg border border-border p-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Payment Method
                    </p>
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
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
                      {pm.network && (
                        <InfoRow label="Network">
                          <span className="capitalize">{pm.network}</span>
                        </InfoRow>
                      )}
                      {pm.country && (
                        <InfoRow label="Country">{pm.country}</InfoRow>
                      )}
                    </dl>
                  </div>
                )}

                {/* Risk Assessment */}
                {(payment.stripe.riskLevel ||
                  typeof payment.stripe.riskScore === "number") && (
                  <div className="rounded-lg border border-border p-3">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Risk Assessment
                      </p>
                      {payment.stripe.riskLevel && (
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                            RISK_STYLES[payment.stripe.riskLevel] ??
                            "bg-muted text-foreground ring-1 ring-border"
                          }`}
                        >
                          {payment.stripe.riskLevel}
                        </span>
                      )}
                    </div>
                    <dl className="space-y-0.5">
                      {typeof payment.stripe.riskScore === "number" && (
                        <InfoRow label="Risk Score">
                          {payment.stripe.riskScore}
                        </InfoRow>
                      )}
                      {payment.stripe.riskLevel && (
                        <InfoRow label="Risk Level">
                          <span className="capitalize">
                            {payment.stripe.riskLevel}
                          </span>
                        </InfoRow>
                      )}
                    </dl>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-warning/20 bg-warning/5 p-3 text-sm">
                <p className="font-semibold text-warning">
                  Live Stripe details unavailable
                </p>
                <p className="text-warning mt-1">
                  {payment.stripeError ??
                    "Stripe details could not be loaded for this payment."}
                </p>
              </div>
            )}
          </Section>
        </div>
      </div>

      {/* Internal notes (extra relevant data not in the base mockup) */}
      {payment.notes.length > 0 && (
        <Section
          title="Internal Notes"
          icon={FileText}
          count={payment.notes.length}
        >
          <ul className="space-y-3">
            {payment.notes.map((note) => (
              <li
                key={note.id}
                className="p-4 bg-warning/5 border border-warning/10 rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-linear-to-br from-warning to-warning flex items-center justify-center text-white text-xs font-semibold shrink-0">
                    {note.authorName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        {note.authorName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(note.createdAt)}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-foreground whitespace-pre-wrap">
                      {note.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>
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
    className={`bg-card border border-border rounded-xl shadow-sm flex flex-col ${className}`}
  >
    <header className="flex items-center justify-between px-5 py-4 border-b border-border">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <h2 className="text-sm font-semibold text-foreground">
          {title}
          {typeof count === "number" && (
            <span className="text-muted-foreground font-normal"> ({count})</span>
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
  <div className="bg-card px-4 py-3">
    <p className="text-[11px] uppercase tracking-wide text-muted-foreground font-semibold">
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
  <div className="flex items-center justify-between gap-3 py-1.5">
    <dt className="text-sm text-muted-foreground shrink-0">{label}</dt>
    <dd className="text-sm font-medium text-foreground text-right min-w-0">
      {children}
    </dd>
  </div>
);

const CopyableId = ({ value, label }: { value: string; label?: string }) => (
  <span className="inline-flex items-start gap-1 min-w-0">
    <span className="font-mono text-xs text-foreground break-all">
      {value}
    </span>
    <CopyButton value={value} label={label} />
  </span>
);

export default PaymentDetailAdmin;
