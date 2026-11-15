export const dynamic = "force-dynamic";

import CustomerOrderHistoryTable from "@/components/Pages/Dashboard/Admin/Customer/CustomerOrderHistoryTable";
import { userService } from "@/services/user.service";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

const DEFAULT_LIMIT = 10;

const AdminCustomerOrdersPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ userId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  const [{ userId }, query] = await Promise.all([params, searchParams]);
  const limitParam = Array.isArray(query.limit) ? query.limit[0] : query.limit;
  const pageParam = Array.isArray(query.page) ? query.page[0] : query.page;
  const limit = Number(limitParam) || DEFAULT_LIMIT;
  const page = Number(pageParam) || 1;

  const [customerResult, ordersResult] = await Promise.all([
    userService.getCustomerByIdForAdmin(userId),
    userService.getCustomerOrderHistoryForAdmin(userId, {
      ...query,
      page: String(page),
      limit: String(limit),
    }),
  ]);

  if (customerResult.error?.status === 404) {
    notFound();
  }

  const customer = customerResult.data;
  const orders = ordersResult.data?.data ?? [];
  const meta = ordersResult.data?.meta;
  const total = meta?.total ?? 0;
  const totalPages = meta?.totalPages ?? Math.max(1, Math.ceil(total / limit));

  if (ordersResult.error) {
    const err = ordersResult.error as {
      message?: string;
      status?: number;
      statusText?: string;
      url?: string;
      errorMessages?: { path: string; message: string }[];
      rawBody?: string | null;
      stack?: string;
    };
    return (
      <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-5 space-y-3 text-sm">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-destructive/20 text-destructive">
            {err.status ?? "ERR"} {err.statusText ?? ""}
          </span>
          <p className="text-destructive font-semibold">
            {err.message ?? "Request failed"}
          </p>
        </div>

        {err.url && (
          <p className="text-xs text-destructive">
            <span className="font-semibold">URL:</span>{" "}
            <span className="font-mono break-all">{err.url}</span>
          </p>
        )}

        {err.rawBody && (
          <details className="text-xs">
            <summary className="cursor-pointer text-destructive font-semibold">
              Raw response body
            </summary>
            <pre className="mt-2 p-3 bg-card border border-destructive/10 rounded text-destructive whitespace-pre-wrap break-all max-h-80 overflow-auto">
              {err.rawBody}
            </pre>
          </details>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <Link
        href={`/admin-dashboard/customers/${userId}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to customer
      </Link>

      <div className="border-b border-border bg-linear-to-r from-primary/5 via-background to-success/5 rounded-md">
        <div className="px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Order History
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground">
                  {customer ? (
                    <>
                      All orders placed by{" "}
                      <span className="font-semibold text-foreground">
                        {customer.name}
                      </span>
                    </>
                  ) : (
                    "Customer order history"
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-card border border-border shadow-sm">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                  Total Orders
                </p>
                <p className="text-xl font-semibold text-foreground">{total}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CustomerOrderHistoryTable
        userId={userId}
        orders={orders}
        currentPage={page}
        totalPages={totalPages}
        total={total}
        limit={limit}
      />
    </div>
  );
};

export default AdminCustomerOrdersPage;