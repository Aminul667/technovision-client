import Link from "next/link";
import { ArrowRight, Package, Trophy } from "lucide-react";
import type { TDashboardTopProduct } from "@/types/dashboard.type";

const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: n >= 1000 ? 0 : 2,
  }).format(n);

const RANK_BADGES = [
  "bg-warning/10 text-warning ring-warning/20",
  "bg-muted text-foreground ring-border",
  "bg-warning/10 text-warning ring-warning/20",
];

interface TopProductsCardProps {
  products: TDashboardTopProduct[];
  subtitle?: string;
}

const TopProductsCard = ({
  products,
  subtitle = "Best sellers by units sold",
}: TopProductsCardProps) => {
  const maxUnits = products.reduce((m, p) => Math.max(m, p.unitsSold), 0) || 1;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Top Products</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <Link
          href="/admin-dashboard/products"
          className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/5"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
          <div className="rounded-full bg-muted p-3">
            <Package className="h-5 w-5 text-muted-foreground" />
          </div>
          No sales yet
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {products.map((p, idx) => {
            const widthPct = (p.unitsSold / maxUnits) * 100;
            return (
              <li key={p.variantId}>
                <Link
                  href={`/admin-dashboard/products/${p.productId}/variants/${p.variantId}`}
                  className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-primary/5 sm:px-6"
                >
                  <span
                    className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ring-1 ${
                      RANK_BADGES[idx] ??
                      "bg-primary/5 text-primary ring-primary/10"
                    }`}
                  >
                    {idx < 3 ? (
                      <Trophy className="h-3.5 w-3.5" />
                    ) : (
                      idx + 1
                    )}
                  </span>

                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.image}
                      alt={p.productTitle}
                      className="h-12 w-12 shrink-0 rounded-lg border border-border bg-muted/50 object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50">
                      <Package className="h-5 w-5 text-muted-foreground" />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground group-hover:text-primary">
                      {p.productTitle}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                      {p.sku}
                    </p>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-primary to-success"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end">
                    <span className="text-sm font-bold text-foreground">
                      {p.unitsSold}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {gbp(p.revenue)}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default TopProductsCard;