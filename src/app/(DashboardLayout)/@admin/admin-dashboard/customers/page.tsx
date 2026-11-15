export const dynamic = "force-dynamic";

import CustomerStats from "@/components/Pages/Dashboard/Admin/Customer/CustomerStats";
import CustomerTable from "@/components/Pages/Dashboard/Admin/Customer/CustomerTable";
import { userService } from "@/services/user.service";

const DEFAULT_LIMIT = 20;

const AdminCustomersPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  const params = await searchParams;
  const limitParam = Array.isArray(params.limit) ? params.limit[0] : params.limit;
  const pageParam = Array.isArray(params.page) ? params.page[0] : params.page;
  const limit = Number(limitParam) || DEFAULT_LIMIT;
  const page = Number(pageParam) || 1;

  // Customers only: admins and the super admin live on the Team page. `role`
  // is set last so a ?role=... in the URL can't override it.
  const [{ data, error }, statsRes] = await Promise.all([
    userService.getCustomersForAdmin({
      ...params,
      page: String(page),
      limit: String(limit),
      role: "USER",
    }),
    userService.getCustomerStatsForAdmin(),
  ]);

  const customers = data?.data ?? [];
  const meta = data?.meta;
  const total = meta?.total ?? 0;
  const totalPages = meta?.totalPages ?? Math.max(1, Math.ceil(total / limit));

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

        {err.stack && (
          <details className="text-xs">
            <summary className="cursor-pointer text-destructive font-semibold">
              Backend stack trace
            </summary>
            <pre className="mt-2 p-3 bg-card border border-destructive/10 rounded text-destructive whitespace-pre-wrap break-all max-h-80 overflow-auto">
              {err.stack}
            </pre>
          </details>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Customers
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage customer accounts
        </p>
      </div>

      {statsRes.data && <CustomerStats stats={statsRes.data} />}

      <CustomerTable
        customers={customers}
        currentPage={page}
        totalPages={totalPages}
        total={total}
        limit={limit}
      />
    </div>
  );
};

export default AdminCustomersPage;
