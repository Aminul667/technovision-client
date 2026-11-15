import Link from "next/link";
import {
  Bell,
  Heart,
  PoundSterling,
  ShoppingBag,
  ShoppingCart,
  Truck,
} from "lucide-react";
import type { TUserDashboardStats } from "@/types/dashboard.type";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);

const formatCount = (value: number) =>
  new Intl.NumberFormat("en-GB").format(value);

interface UserStatCardsProps {
  stats: TUserDashboardStats;
}

const UserStatCards = ({ stats }: UserStatCardsProps) => {
  const secondary = [
    {
      label: "Total Orders",
      value: formatCount(stats.totalOrders),
      hint: `${formatCount(stats.ordersInProgress)} in progress`,
      icon: ShoppingBag,
      accent: "text-primary bg-primary/5 ring-primary/10",
      hover: "hover:border-primary/20",
      href: "/dashboard/orders",
    },
    {
      label: "In Progress",
      value: formatCount(stats.ordersInProgress),
      hint: "Paid or shipped",
      icon: Truck,
      accent: "text-warning bg-warning/5 ring-warning/10",
      hover: "hover:border-warning/20",
      href: "/dashboard/orders",
    },
    {
      label: "Wishlist",
      value: formatCount(stats.wishlistCount),
      hint: stats.wishlistCount === 1 ? "saved item" : "saved items",
      icon: Heart,
      accent: "text-destructive bg-destructive/5 ring-destructive/10",
      hover: "hover:border-destructive/20",
      href: "/wishlist",
    },
    {
      label: "In Cart",
      value: formatCount(stats.cartItemCount),
      hint: stats.cartItemCount === 1 ? "line item" : "line items",
      icon: ShoppingCart,
      accent: "text-primary bg-primary/5 ring-primary/10",
      hover: "hover:border-primary/20",
      href: "/cart",
    },
    {
      label: "Notifications",
      value: formatCount(stats.unreadNotifications),
      hint: stats.unreadNotifications === 1 ? "unread" : "unread",
      icon: Bell,
      accent: "text-success bg-success/5 ring-success/10",
      hover: "hover:border-success/20",
      href: "/dashboard",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {/* Total spent (highlighted) */}
      <div className="group relative overflow-hidden rounded-2xl bg-linear-to-br from-primary to-success p-5 text-white shadow-sm transition hover:shadow-md sm:col-span-2 xl:col-span-1">
        <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-foreground/80">
              Total Spent
            </p>
            <p className="mt-2 text-3xl font-bold tracking-tight">
              {formatCurrency(stats.totalSpent)}
            </p>
          </div>
          <div className="rounded-xl bg-white/15 p-2.5 backdrop-blur-sm">
            <PoundSterling className="h-5 w-5" />
          </div>
        </div>
        <p className="relative mt-4 text-xs text-primary-foreground/80">
          Across {formatCount(stats.totalOrders)} order
          {stats.totalOrders === 1 ? "" : "s"} · excludes refunds & cancellations
        </p>
      </div>

      {secondary.map(({ label, value, hint, icon: Icon, accent, hover, href }) => (
        <Link
          key={label}
          href={href}
          className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:shadow-md ${hover}`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {label}
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                {value}
              </p>
            </div>
            <div className={`rounded-xl p-2.5 ring-1 ${accent}`}>
              <Icon className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{hint}</p>
        </Link>
      ))}
    </div>
  );
};

export default UserStatCards;