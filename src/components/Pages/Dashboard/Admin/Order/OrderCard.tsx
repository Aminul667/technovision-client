import { TAdminOrder, TOrderStatus } from "@/types/order.type";
import { Calendar, CreditCard, MapPin, Package, PoundSterling } from "lucide-react";
import Link from "next/link";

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

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const OrderCard = ({
  order,
  index,
  startIndex,
}: {
  order: TAdminOrder;
  index: number;
  startIndex: number;
}) => {
  return (
    <Link
      href={`/admin-dashboard/order/${order.id}`}
      className="block p-4 border border-border rounded-xl bg-card hover:shadow-md hover:border-primary/20 transition-all"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground">
            #{startIndex + index + 1}
          </span>
          <span className="text-xs text-muted-foreground">·</span>
          <span className="text-xs font-mono text-foreground">
            {order.orderNumber}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[order.status]}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[order.status]}`} />
            {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
          </span>
          {order.refundedAmount > 0 && order.status !== "REFUNDED" && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-warning/10 text-warning ring-1 ring-warning/20">
              <span className="w-1.5 h-1.5 rounded-full bg-warning" />
              Partially refunded
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3 pb-3 border-b border-border">
        {order.user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={order.user.image}
            alt={order.user.name}
            className="w-10 h-10 rounded-full object-cover border border-border"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center text-white text-sm font-semibold">
            {order.user.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground truncate">
            {order.user.name}
          </p>
          <p className="text-xs text-muted-foreground truncate">{order.user.email}</p>
        </div>
        <div className="text-right">
          <p className="text-base font-bold text-foreground inline-flex items-center gap-0.5">
            <PoundSterling className="w-3.5 h-3.5 text-muted-foreground" />
            {order.total.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="flex items-start gap-1.5 text-muted-foreground">
          <MapPin className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate">
              {order.shippingCity}
            </p>
            <p className="text-muted-foreground truncate">
              {order.shippingCountry} · {order.shippingPostalCode}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-1.5 text-muted-foreground">
          <Calendar className="w-3.5 h-3.5 text-muted-foreground mt-0.5 shrink-0" />
          <div>
            <p className="font-medium text-foreground">{formatDate(order.createdAt)}</p>
            <p className="text-muted-foreground">Created</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Package className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span>{order._count.orderItems} item(s)</span>
        </div>
        {order.paymentIntentId && (
          <div className="flex items-start gap-1.5 text-muted-foreground">
            <CreditCard className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
            <span className="font-mono break-all">
              {order.paymentIntentId}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default OrderCard;