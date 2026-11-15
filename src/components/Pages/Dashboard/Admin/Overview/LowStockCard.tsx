import Link from "next/link";
import { AlertTriangle, ArrowRight, Package } from "lucide-react";
import type { TDashboardLowStockItem } from "@/types/dashboard.type";

interface LowStockCardProps {
  items: TDashboardLowStockItem[];
  threshold: number;
  outOfStockCount: number;
}

const LowStockCard = ({
  items,
  threshold,
  outOfStockCount,
}: LowStockCardProps) => {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-warning/20 bg-linear-to-br from-warning/5 via-background to-background shadow-sm">
      <div className="flex items-center justify-between border-b border-warning/10 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-warning/10 p-2 ring-1 ring-warning/20">
            <AlertTriangle className="h-5 w-5 text-warning" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Low Stock Alerts
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {items.length} variants at or below {threshold} units ·{" "}
              <span className="font-semibold text-destructive">
                {outOfStockCount} out of stock
              </span>
            </p>
          </div>
        </div>
        <Link
          href="/admin-dashboard/products"
          className="hidden sm:inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-warning hover:bg-warning/10"
        >
          Manage
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
          <Package className="h-6 w-6 text-muted-foreground" />
          Inventory looks healthy
        </div>
      ) : (
        <div className="grid flex-1 auto-rows-min grid-cols-1 gap-3 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item) => {
            const isOOS = item.stock === 0;
            return (
              <Link
                key={item.variantId}
                href={`/admin-dashboard/products/${item.productId}/variants/${item.variantId}`}
                className={`group flex items-center gap-3 rounded-xl border bg-card p-3 transition hover:shadow-md ${
                  isOOS
                    ? "border-destructive/20 hover:border-destructive/30"
                    : "border-warning/20 hover:border-warning/30"
                }`}
              >
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.productTitle}
                    className="h-14 w-14 shrink-0 rounded-lg border border-border bg-muted/50 object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50">
                    <Package className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground group-hover:text-primary">
                    {item.productTitle}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                    {item.sku}
                  </p>
                  <div className="mt-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${
                        isOOS
                          ? "bg-destructive/5 text-destructive ring-destructive/20"
                          : "bg-warning/5 text-warning ring-warning/20"
                      }`}
                    >
                      {isOOS ? "Out of stock" : `${item.stock} left`}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LowStockCard;