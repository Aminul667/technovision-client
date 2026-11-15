import { TAdminOrderDetail, TOrderStatus } from "@/types/order.type";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FileText,
  Eye,
  EyeOff,
  Hash,
  History,
  Lock,
  Mail,
  MessageSquareText,
  MapPin,
  Package,
  PackageCheck,
  Phone,
  PoundSterling,
  RotateCcw,
  ShieldCheck,
  Truck,
  User as UserIcon,
} from "lucide-react";
import Link from "next/link";
import AddOrderNoteForm from "./AddOrderNoteForm";
import CopyButton from "./CopyButton";
import IssueRefundDialog from "./IssueRefundDialog";
import PrintButton from "./PrintButton";
import UpdateOrderStatusDialog from "./UpdateOrderStatusDialog";
import OrderDetailsDialog from "./OrderDetailsDialog";
import StatusHistory from "./StatusHistory";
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
  key: TOrderStatus;
  label: string;
  icon: typeof Package;
}[] = [
  { key: "PENDING", label: "Placed", icon: FileText },
  { key: "PAID", label: "Paid", icon: ShieldCheck },
  { key: "SHIPPED", label: "Shipped", icon: Truck },
  { key: "COMPLETED", label: "Delivered", icon: PackageCheck },
];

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
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[status]}`}
  >
    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[status]}`} />
    {status.charAt(0) + status.slice(1).toLowerCase()}
  </span>
);

const PartiallyRefundedBadge = () => (
  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-warning/10 text-warning ring-1 ring-warning/20">
    <span className="w-1.5 h-1.5 rounded-full bg-warning" />
    Partially refunded
  </span>
);

const OrderDetailAdmin = ({ order }: { order: TAdminOrderDetail }) => {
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

  const currentStepIndex = TIMELINE_STEPS.findIndex(
    (s) => s.key === order.status,
  );
  const cancelled = order.status === "CANCELLED" || order.status === "REFUNDED";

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

  const remainingRefundable = Math.max(0, order.total - order.refundedAmount);
  const partiallyRefunded =
    order.refundedAmount > 0 && order.status !== "REFUNDED";
  const canRefund = !!order.paidAt && remainingRefundable > 0;

  return (
    <div className="space-y-6 pb-10">
      {/* Top card: header + summary + timeline */}
      <section className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 space-y-5">
          {/* Back link + actions */}
          <div className="flex items-center justify-between gap-3 print:hidden">
            <Link
              href="/admin-dashboard/order"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Orders
            </Link>
            <div className="flex items-center gap-2">
              <PrintButton />
              <OrderDetailsDialog
                orderId={order.id}
                currentNote={order.customerNote}
                currentSerials={order.serials}
              />
              {canRefund && (
                <IssueRefundDialog
                  orderId={order.id}
                  orderTotal={order.total}
                  refundedAmount={order.refundedAmount}
                  items={order.orderItems.map((item) => ({
                    id: item.id,
                    productName: item.productName,
                    sku: item.sku,
                    quantity: item.quantity,
                  }))}
                />
              )}
              <UpdateOrderStatusDialog
                orderId={order.id}
                currentStatus={order.status}
                currentTrackingNumber={order.trackingNumber}
                currentCarrier={order.carrier}
                currentTrackingLink={order.trackingLink}
                currentDeliveryType={order.deliveryType}
              />
            </div>
          </div>

          {/* Title + stat strip */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl sm:text-[28px] font-bold text-foreground leading-tight">
                  Order {order.orderNumber}
                </h1>
                <StatusBadge status={order.status} />
                {partiallyRefunded && <PartiallyRefundedBadge />}
              </div>
              <div className="flex items-start gap-1.5 text-sm text-muted-foreground">
                <span className="shrink-0">Order ID:</span>
                <span className="font-mono text-foreground break-all">
                  {order.id}
                </span>
                <CopyButton value={order.id} label="Order ID" />
              </div>

              {/* Date row */}
              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-3">
                <DateItem
                  icon={Calendar}
                  label="Placed on"
                  value={formatDateTime(order.createdAt)}
                />
                {order.paidAt && (
                  <DateItem
                    icon={CreditCard}
                    label="Paid on"
                    value={formatDateTime(order.paidAt)}
                  />
                )}
                {order.shippedAt && (
                  <DateItem
                    icon={Truck}
                    label="Shipped on"
                    value={formatDateTime(order.shippedAt)}
                  />
                )}
              </div>
            </div>

            {/* Stat box */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:w-auto gap-px bg-muted rounded-xl border border-border overflow-hidden shrink-0">
              <StatCell label="Total Paid">
                <span className="text-lg font-bold text-success inline-flex items-center gap-0.5">
                  <PoundSterling className="w-4 h-4" />
                  {order.total.toFixed(2)}
                </span>
              </StatCell>
              <StatCell label="Items">
                <span className="text-lg font-bold text-foreground">
                  {itemsCount}
                </span>
              </StatCell>
              <StatCell label="Payment Status">
                <StatusBadge status={order.status} />
              </StatCell>
              <StatCell label="Delivery">
                <span className="text-sm font-semibold text-foreground capitalize">
                  {order.deliveryType || "—"}
                </span>
              </StatCell>
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-xl border border-border bg-muted/50 px-4 py-5 sm:px-6">
            <div className="flex items-start justify-between gap-2">
              {TIMELINE_STEPS.map((step, idx) => {
                const reached =
                  !cancelled && currentStepIndex >= 0 && idx <= currentStepIndex;
                const Icon = step.icon;
                const date = stepDates[idx];
                return (
                  <div
                    key={step.key}
                    className="flex-1 flex items-start min-w-0"
                  >
                    <div className="flex flex-col items-center text-center flex-1 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors ${
                          reached
                            ? "bg-primary border-primary text-white"
                            : "bg-card border-border text-muted-foreground"
                        }`}
                      >
                        {reached ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Icon className="w-4 h-4" />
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
                          : "Pending"}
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
                Order was {order.status.toLowerCase()}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main grid with aligned rows: each row's left + right cards share a height */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:items-stretch">
        {/* Row 1: Order Items | Delivery Information */}
        <Section
          title="Order Items"
          icon={Package}
          count={order.orderItems.length}
          className="lg:col-span-2"
        >
          <ul className="divide-y divide-border">
            {order.orderItems.map((item) => {
              const variantInactive =
                !item.variant?.isActive || item.variant?.isDeleted;
              const productDeleted = item.variant?.product?.isDeleted;
              const lineTotal = item.finalPrice;

              return (
                <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex gap-4">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-20 h-20 rounded-lg object-cover border border-border shrink-0"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <Package className="w-7 h-7 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="min-w-0">
                          {item.variant?.product?.slug && !productDeleted ? (
                            <Link
                              href={`/products/${item.variant.product.slug}/${item.variant.product.id}`}
                              className="text-sm font-semibold text-foreground hover:text-primary hover:underline"
                            >
                              {item.productName}
                            </Link>
                          ) : (
                            <p className="text-sm font-semibold text-foreground">
                              {item.productName}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground font-mono mt-0.5">
                            SKU: {item.sku}
                          </p>

                          {item.attributes && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {Object.entries(item.attributes).map(
                                ([key, value]) => {
                                  if (!value) return null;
                                  if (key === "colorCode") return null;
                                  const isColor = key === "colorName";
                                  const colorCode = item.attributes.colorCode;
                                  return (
                                    <span
                                      key={key}
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs bg-muted text-foreground border border-border"
                                    >
                                      {isColor && colorCode && (
                                        <span
                                          className="w-2.5 h-2.5 rounded-full border border-border"
                                          style={{
                                            backgroundColor: colorCode,
                                          }}
                                        />
                                      )}
                                      <span className="text-muted-foreground">
                                        {key}:
                                      </span>
                                      <span className="font-medium">
                                        {value}
                                      </span>
                                    </span>
                                  );
                                },
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-4 sm:gap-6 shrink-0 sm:pl-4">
                          <div className="text-center">
                            <p className="text-sm font-semibold text-foreground">
                              £{item.unitPrice.toFixed(2)}
                            </p>
                            <p className="text-xs text-muted-foreground">Unit price</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-semibold text-foreground">
                              × {item.quantity}
                            </p>
                            <p className="text-xs text-muted-foreground">Quantity</p>
                          </div>
                          <div className="text-right min-w-[70px]">
                            <p className="text-sm font-bold text-foreground">
                              £{lineTotal.toFixed(2)}
                            </p>
                            <p className="text-xs text-muted-foreground">Total</p>
                          </div>
                        </div>
                      </div>

                      {(variantInactive || productDeleted) && (
                        <p className="mt-2 text-xs text-destructive inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
                          {productDeleted
                            ? "Product deleted"
                            : item.variant?.isDeleted
                              ? "Variant deleted"
                              : "Variant inactive"}
                        </p>
                      )}

                      {item.variant && !variantInactive && !productDeleted && (
                        <p className="mt-2 text-xs text-muted-foreground">
                          Stock left:{" "}
                          <span
                            className={`font-medium ${
                              item.variant.stock <= 5
                                ? "text-destructive"
                                : "text-foreground"
                            }`}
                          >
                            {item.variant.stock}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Note to the customer (Note & Serial dialog) */}
          {order.customerNote && (
            <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-3">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                  <MessageSquareText className="w-3.5 h-3.5" />
                  Note to customer
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary">
                  <Eye className="w-3 h-3" />
                  Visible to customer
                </span>
              </div>
              <p className="text-sm text-foreground whitespace-pre-wrap">
                {order.customerNote}
              </p>
            </div>
          )}

          {/* Serials (Note & Serial dialog) */}
          {order.serials && order.serials.length > 0 && (
            <div className="mt-4 rounded-lg border border-border bg-muted/40 p-3">
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                <Hash className="w-3.5 h-3.5" />
                Serial
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
                {order.serials.map((s) => (
                  <div
                    key={s.key}
                    className="flex items-center justify-between gap-3 min-w-0"
                  >
                    <dt className="text-sm text-muted-foreground shrink-0">
                      {s.key}
                    </dt>
                    <dd className="text-sm font-medium text-foreground inline-flex items-start gap-1 min-w-0">
                      <span className="font-mono break-all">{s.value}</span>
                      <CopyButton value={s.value} label={s.key} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Summary */}
          <div className="mt-4 pt-4 border-t border-border space-y-2 text-sm sm:ml-auto sm:max-w-xs">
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
                <PoundSterling className="w-4 h-4 text-muted-foreground" />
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
                <div className="flex justify-between font-bold text-foreground text-base pt-2 border-t border-border">
                  <span>Net Paid</span>
                  <span className="inline-flex items-center gap-0.5">
                    <PoundSterling className="w-4 h-4 text-muted-foreground" />
                    {remainingRefundable.toFixed(2)}
                  </span>
                </div>
              </>
            )}
          </div>
        </Section>

        <Section title="Delivery Information" icon={Truck}>
          {hasDelivery ? (
            <>
              <dl className="space-y-0.5">
                <InfoRow label="Delivery Type">
                  <span className="capitalize">
                    {order.deliveryType || "—"}
                  </span>
                </InfoRow>
                <InfoRow label="Carrier">{order.carrier || "—"}</InfoRow>
                {order.trackingNumber && (
                  <InfoRow label="Tracking Number">
                    <span className="inline-flex items-start gap-1 min-w-0">
                      <span className="font-mono break-all">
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
                      className="inline-flex items-center gap-1 text-primary hover:text-primary/80 hover:underline font-medium"
                    >
                      Track Order
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </InfoRow>
                )}
                <InfoRow label="Shipped At">
                  {formatDateTime(order.shippedAt)}
                </InfoRow>
              </dl>

              {order.status === "SHIPPED" && (
                <div className="mt-4 rounded-lg bg-success/5 border border-success/10 p-3 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
                  <div className="text-sm">
                    <p className="font-semibold text-success">
                      Your order is on the way!
                    </p>
                    <p className="text-success text-xs mt-0.5">
                      Estimated delivery in 1–2 business days.
                    </p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Delivery details will appear here once the order ships.
            </p>
          )}
        </Section>

        {/* Row 2: Order Notes | Customer */}
        <Section
          title="Internal Notes"
          icon={FileText}
          count={order.notes.length}
          className="lg:col-span-2"
          action={
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground ring-1 ring-border">
              <Lock className="w-3 h-3" />
              Admin only
            </span>
          }
        >
          <div className="space-y-4">
            <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
              <EyeOff className="w-3.5 h-3.5 mt-px shrink-0" />
              <span>
                Only admins can see these notes. To leave a message the
                customer can see, use{" "}
                <span className="font-medium text-foreground">Note &amp; Serial</span>.
              </span>
            </p>
            <AddOrderNoteForm orderId={order.id} />

            {order.notes.length > 0 ? (
              <ul className="space-y-3">
                {order.notes.map((note) => (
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
            ) : (
              <div className="text-sm text-muted-foreground">
                No notes added to this order.
              </div>
            )}
          </div>
        </Section>

        <Section title="Customer" icon={UserIcon}>
          <div className="flex items-center gap-3">
            {order.user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={order.user.image}
                alt={order.user.name}
                className="w-12 h-12 rounded-full object-cover border border-border"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-primary to-success flex items-center justify-center text-white text-base font-semibold">
                {order.user.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">
                {order.user.name}
              </p>
              <p className="text-xs text-muted-foreground font-mono break-all">
                {order.user.id}
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex items-center gap-2 text-foreground">
              <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
              <a
                href={`mailto:${order.user.email}`}
                className="hover:text-primary hover:underline truncate"
              >
                {order.user.email}
              </a>
            </div>
            {order.contactNumber && (
              <div className="flex items-center gap-2 text-foreground">
                <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                <a
                  href={`tel:${order.contactNumber}`}
                  className="hover:text-primary hover:underline"
                >
                  {order.contactNumber}
                </a>
              </div>
            )}
          </div>
        </Section>

        {/* Refund history (only when refunds exist) */}
        {(order.refunds.length > 0 || order.refundedAmount > 0) && (
          <Section
            title="Refund History"
            icon={RotateCcw}
            count={order.refunds.length}
            className="lg:col-span-3"
            action={
              <span className="text-xs text-muted-foreground">
                £{order.refundedAmount.toFixed(2)} of £{order.total.toFixed(2)}{" "}
                refunded
              </span>
            }
          >
            {order.refunds.length > 0 ? (
              <ul className="space-y-3">
                {order.refunds.map((refund) => (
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
                            £{refund.amount.toFixed(2)} refunded by{" "}
                            {refund.authorName}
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
                            <span className="font-mono break-all">
                              {refund.stripeRefundId}
                            </span>
                            <CopyButton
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
                No refund records for this order.
              </p>
            )}
          </Section>
        )}

        {/* Who changed the status, and when */}
        <Section
          title="Status History"
          icon={History}
          count={order.statusHistory.length}
          className="lg:col-span-3"
        >
          <StatusHistory entries={order.statusHistory} />
        </Section>

        {/* Row 3: Shipping + Billing | Payment Information */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Section
            title="Shipping Address"
            icon={MapPin}
            className="h-full"
            action={
              order.billingSameAsShipping ? (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-success/5 text-success ring-1 ring-success/20">
                  Same as billing
                </span>
              ) : undefined
            }
          >
            <address className="not-italic text-sm text-foreground leading-relaxed">
              <p className="font-medium text-foreground">{order.user.name}</p>
              <p>{order.shippingStreet}</p>
              <p>
                {order.shippingCity}, {order.shippingPostalCode}
              </p>
              <p>{order.shippingCountry}</p>
              {order.contactNumber && <p>{order.contactNumber}</p>}
            </address>
          </Section>

          <Section title="Billing Address" icon={CreditCard} className="h-full">
            {order.billingSameAsShipping ? (
              <p className="text-sm text-muted-foreground italic">
                Same as shipping address
              </p>
            ) : (
              <address className="not-italic text-sm text-foreground leading-relaxed">
                <p className="font-medium text-foreground">{order.user.name}</p>
                <p>{order.billingStreet}</p>
                <p>
                  {order.billingCity}, {order.billingPostalCode}
                </p>
                <p>{order.billingCountry}</p>
                {order.contactNumber && <p>{order.contactNumber}</p>}
              </address>
            )}
          </Section>
        </div>

        <Section title="Payment Information" icon={ShieldCheck}>
          <dl className="space-y-0.5">
            <InfoRow label="Payment Status">
              <StatusBadge status={order.status} />
            </InfoRow>
            <InfoRow label="Payment Intent ID">
              {order.paymentIntentId ? (
                <span className="inline-flex items-start gap-1 min-w-0">
                  <span className="font-mono break-all">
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
      </div>

      {/* Order summary footer */}
      <Section title="Order Summary" icon={FileText}>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
          <SummaryPair label="Order ID">
            <span className="inline-flex items-start gap-1 min-w-0">
              <span className="font-mono break-all">
                {order.id}
              </span>
              <CopyButton value={order.id} label="Order ID" />
            </span>
          </SummaryPair>
          <SummaryPair label="Order Date">
            {formatDateTime(order.createdAt)}
          </SummaryPair>
          <SummaryPair label="Order Number">
            <span className="inline-flex items-start gap-1 min-w-0">
              <span className="font-mono">{order.orderNumber}</span>
              <CopyButton value={order.orderNumber} label="Order number" />
            </span>
          </SummaryPair>
          <SummaryPair label="Last Updated">
            {formatDateTime(order.updatedAt)}
          </SummaryPair>
        </dl>
      </Section>

      {/* Help footer */}
      <p className="text-center text-sm text-muted-foreground print:hidden">
        Need help?{" "}
        <Link
          href="/frequently-asked-questions"
          className="text-primary hover:text-primary/80 hover:underline font-medium"
        >
          Contact our support team
        </Link>
      </p>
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

const DateItem = ({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Package;
  label: string;
  value: string;
}) => (
  <div className="flex items-center gap-2.5">
    <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
      <Icon className="w-4 h-4 text-muted-foreground" />
    </div>
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-foreground">{value}</p>
    </div>
  </div>
);

const StatCell = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="bg-card px-4 py-3 min-w-[110px]">
    <p className="text-[11px] uppercase tracking-wide text-muted-foreground font-semibold">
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
  <div className="flex items-center justify-between gap-4 py-2">
    <dt className="text-sm text-muted-foreground shrink-0">{label}</dt>
    <dd className="text-sm font-medium text-foreground text-right min-w-0">
      {children}
    </dd>
  </div>
);

const SummaryPair = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-center justify-between gap-4">
    <dt className="text-sm text-muted-foreground shrink-0">{label}</dt>
    <dd className="text-sm font-medium text-foreground text-right min-w-0">
      {children}
    </dd>
  </div>
);

export default OrderDetailAdmin;
