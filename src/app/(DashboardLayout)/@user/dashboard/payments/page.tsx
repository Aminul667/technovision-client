export const dynamic = "force-dynamic";

import UserPaymentTable from "@/components/Pages/Dashboard/User/Payment/UserPaymentTable";
import { orderService } from "@/services/order.service";
import { Wallet } from "lucide-react";

const DEFAULT_LIMIT = 10;

const UserPaymentsPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  const params = await searchParams;
  const limitParam = Array.isArray(params.limit) ? params.limit[0] : params.limit;
  const pageParam = Array.isArray(params.page) ? params.page[0] : params.page;
  const limit = Number(limitParam) || DEFAULT_LIMIT;
  const page = Number(pageParam) || 1;

  const { data, error } = await orderService.getPaymentHistory({
    ...params,
    page: String(page),
    limit: String(limit),
  });

  const payments = data?.data ?? [];
  const meta = data?.meta;
  const total = meta?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  if (error) {
    const err = error as {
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

        {err.errorMessages && err.errorMessages.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-destructive mb-1">
              Validation errors:
            </p>
            <ul className="list-disc list-inside text-xs text-destructive space-y-0.5">
              {err.errorMessages.map((e, i) => (
                <li key={i}>
                  <span className="font-mono">{e.path}</span>: {e.message}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="border-b border-border bg-linear-to-r from-primary/5 via-background to-success/5 rounded-md mb-8">
        <div className="px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                <Wallet className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Payment History
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Your past orders and their payment status
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-lg bg-card border border-border shadow-sm">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                  Total Payments
                </p>
                <p className="text-xl font-semibold text-foreground">{total}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <UserPaymentTable
        payments={payments}
        currentPage={page}
        totalPages={totalPages}
        total={total}
        limit={limit}
      />
    </div>
  );
};

export default UserPaymentsPage;