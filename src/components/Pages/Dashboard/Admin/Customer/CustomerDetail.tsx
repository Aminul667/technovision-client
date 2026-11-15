import {
  TAdminCustomerDetail,
  TAdminCustomerRecentOrder,
  TUserRole,
  TUserStatus,
} from "@/types/user.type";
import {
  ArrowLeft,
  BadgeCheck,
  Calendar,
  CreditCard,
  Hash,
  Mail,
  Package,
  Phone,
  PoundSterling,
  ShieldCheck,
  ShoppingBag,
  Star,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { formatRole } from "@/constants/role";

const ROLE_STYLES: Record<TUserRole, string> = {
  USER: "bg-muted text-foreground ring-1 ring-border",
  ADMIN: "bg-primary/10 text-primary ring-1 ring-primary/20",
  SUPER_ADMIN: "bg-warning/10 text-warning ring-1 ring-warning/20",
};

const STATUS_STYLES: Record<TUserStatus, string> = {
  ACTIVE: "bg-success/10 text-success ring-1 ring-success/20",
  SUSPENDED: "bg-warning/10 text-warning ring-1 ring-warning/20",
  BANNED: "bg-destructive/10 text-destructive ring-1 ring-destructive/20",
};

const STATUS_DOT: Record<TUserStatus, string> = {
  ACTIVE: "bg-success",
  SUSPENDED: "bg-warning",
  BANNED: "bg-destructive",
};

const ORDER_STATUS_STYLES: Record<
  TAdminCustomerRecentOrder["status"],
  string
> = {
  PENDING: "bg-warning/10 text-warning ring-1 ring-warning/20",
  PAID: "bg-success/10 text-success ring-1 ring-success/20",
  SHIPPED: "bg-primary/10 text-primary ring-1 ring-primary/20",
  COMPLETED: "bg-primary/10 text-primary ring-1 ring-primary/20",
  CANCELLED: "bg-destructive/10 text-destructive ring-1 ring-destructive/20",
  REFUNDED: "bg-muted text-foreground ring-1 ring-border",
};

const ORDER_STATUS_DOT: Record<TAdminCustomerRecentOrder["status"], string> = {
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

const CustomerDetail = ({
  customer,
}: {
  customer: TAdminCustomerDetail;
}) => {
  const { summary } = customer;
  const avgOrderValue =
    summary.paidOrderCount > 0
      ? summary.lifetimeRevenue / summary.paidOrderCount
      : 0;

  return (
    <div className="space-y-6 pb-10">
      <div>
        <Link
          href="/admin-dashboard/customers"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all customers
        </Link>
      </div>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-linear-to-br from-primary/5 via-background to-success/5">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-success/20 rounded-full blur-3xl" />
        </div>
        <div className="relative px-6 py-7 sm:px-8 sm:py-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex items-start gap-5 min-w-0">
              {customer.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={customer.image}
                  alt={customer.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-border shadow-sm shrink-0"
                />
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-primary to-success flex items-center justify-center text-white text-2xl font-bold shrink-0">
                  {customer.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[customer.status]}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[customer.status]}`}
                    />
                    {customer.status.charAt(0) +
                      customer.status.slice(1).toLowerCase()}
                  </span>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${ROLE_STYLES[customer.role]}`}
                  >
                    <ShieldCheck className="w-3 h-3 mr-1" />
                    {formatRole(customer.role)}
                  </span>
                  {customer.emailVerified && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary ring-1 ring-primary/20">
                      <BadgeCheck className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                </div>

                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground truncate">
                    {customer.name}
                  </h1>
                  <p className="text-xs text-muted-foreground font-mono mt-1 break-all flex items-center gap-1">
                    <Hash className="w-3 h-3" />
                    {customer.id}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <a
                      href={`mailto:${customer.email}`}
                      className="hover:text-primary hover:underline"
                    >
                      {customer.email}
                    </a>
                  </span>
                  {customer.phone && (
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <a
                        href={`tel:${customer.phone}`}
                        className="hover:text-primary hover:underline"
                      >
                        {customer.phone}
                      </a>
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    Joined {formatDate(customer.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Lifetime Revenue"
          value={`£${summary.lifetimeRevenue.toFixed(2)}`}
          icon={PoundSterling}
          accent="from-success to-success"
        />
        <StatCard
          label="Paid Orders"
          value={String(summary.paidOrderCount)}
          icon={CreditCard}
          accent="from-primary to-primary/70"
          sub={`${summary.totalOrderCount} total`}
        />
        <StatCard
          label="Avg Order Value"
          value={`£${avgOrderValue.toFixed(2)}`}
          icon={Wallet}
          accent="from-primary to-primary/70"
        />
        <StatCard
          label="Ratings Posted"
          value={String(customer._count.ratings)}
          icon={Star}
          accent="from-warning to-warning"
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Section
            title="Recent Orders"
            icon={ShoppingBag}
            count={customer.recentOrders.length}
            action={
              customer._count.orders > customer.recentOrders.length ? (
                <Link
                  href={`/admin-dashboard/customers/${customer.id}/orders`}
                  className="text-xs font-semibold text-primary hover:text-primary/80 hover:underline inline-flex items-center gap-0.5"
                >
                  View all ({customer._count.orders})
                </Link>
              ) : customer._count.orders > 0 ? (
                <Link
                  href={`/admin-dashboard/customers/${customer.id}/orders`}
                  className="text-xs font-semibold text-primary hover:text-primary/80 hover:underline"
                >
                  Filter
                </Link>
              ) : null
            }
          >
            {customer.recentOrders.length === 0 ? (
              <div className="py-8 text-center">
                <Package className="w-10 h-10 text-muted-foreground/60 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No orders yet</p>
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {customer.recentOrders.map((order) => (
                  <li key={order.id} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      href={`/admin-dashboard/order/${order.id}`}
                      className="flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors font-mono">
                            {order.orderNumber}
                          </p>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${ORDER_STATUS_STYLES[order.status]}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${ORDER_STATUS_DOT[order.status]}`}
                            />
                            {order.status.charAt(0) +
                              order.status.slice(1).toLowerCase()}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDateTime(order.createdAt)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Package className="w-3 h-3" />
                            {order._count.orderItems} item
                            {order._count.orderItems === 1 ? "" : "s"}
                          </span>
                          {order.paidAt && (
                            <span className="inline-flex items-center gap-1 text-success">
                              Paid {formatDateTime(order.paidAt)}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-bold text-foreground inline-flex items-center gap-0.5">
                          <PoundSterling className="w-3.5 h-3.5 text-muted-foreground" />
                          {order.total.toFixed(2)}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </div>

        {/* Profile sidebar */}
        <div className="space-y-6">
          <Section title="Profile" icon={ShieldCheck}>
            <dl className="space-y-3 text-sm">
              <Row label="Role">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${ROLE_STYLES[customer.role]}`}
                >
                  {formatRole(customer.role)}
                </span>
              </Row>
              <Row label="Status">
                <span
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[customer.status]}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[customer.status]}`}
                  />
                  {customer.status.charAt(0) +
                    customer.status.slice(1).toLowerCase()}
                </span>
              </Row>
              <Row label="Email">
                <span className="break-all">{customer.email}</span>
                {customer.emailVerified && (
                  <span className="ml-1 inline-flex items-center gap-0.5 text-primary text-xs">
                    <BadgeCheck className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </Row>
              <Row label="Phone">
                {customer.phone ? (
                  <a
                    href={`tel:${customer.phone}`}
                    className="hover:text-primary hover:underline"
                  >
                    {customer.phone}
                  </a>
                ) : (
                  "—"
                )}
              </Row>
              <Row label="Joined">{formatDateTime(customer.createdAt)}</Row>
              <Row label="Last updated">
                {formatDateTime(customer.updatedAt)}
              </Row>
            </dl>
          </Section>

          <Section title="Activity" icon={Star}>
            <dl className="space-y-3 text-sm">
              <Row label="Total orders">
                <span className="font-semibold">{customer._count.orders}</span>
              </Row>
              <Row label="Paid orders">
                <span className="font-semibold text-success">
                  {summary.paidOrderCount}
                </span>
              </Row>
              <Row label="Ratings">
                <span className="font-semibold">{customer._count.ratings}</span>
              </Row>
            </dl>
          </Section>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({
  label,
  value,
  icon: Icon,
  accent,
  sub,
}: {
  label: string;
  value: string;
  icon: typeof Package;
  accent: string;
  sub?: string;
}) => (
  <div className="bg-card border border-border rounded-xl shadow-sm p-5">
    <div className="flex items-start justify-between">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
          {label}
        </p>
        <p className="mt-2 text-xl font-bold text-foreground truncate">
          {value}
        </p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
      <div
        className={`w-9 h-9 rounded-lg bg-linear-to-br ${accent} flex items-center justify-center shrink-0`}
      >
        <Icon className="w-4 h-4 text-white" />
      </div>
    </div>
  </div>
);

const Section = ({
  title,
  icon: Icon,
  count,
  action,
  children,
}: {
  title: string;
  icon: typeof Package;
  count?: number;
  action?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <section className="bg-card border border-border rounded-xl shadow-sm">
    <header className="flex items-center justify-between px-5 py-4 border-b border-border">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        {typeof count === "number" && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-foreground">
            {count}
          </span>
        )}
      </div>
      {action}
    </header>
    <div className="px-5 py-4">{children}</div>
  </section>
);

const Row = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-start justify-between gap-3">
    <dt className="text-xs uppercase tracking-wide text-muted-foreground font-semibold shrink-0 pt-0.5">
      {label}
    </dt>
    <dd className="text-sm text-foreground text-right min-w-0">{children}</dd>
  </div>
);

export default CustomerDetail;