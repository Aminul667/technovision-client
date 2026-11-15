export const dynamic = "force-dynamic";

import PaymentDetailAdmin from "@/components/Pages/Dashboard/Admin/Payment/PaymentDetailAdmin";
import { orderService } from "@/services/order.service";
import { notFound } from "next/navigation";

const AdminPaymentDetailPage = async ({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) => {
  const { orderId } = await params;
  const { data, error } = await orderService.getPaymentDetailForAdmin(orderId);

  if (error?.status === 404) {
    notFound();
  }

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

  if (!data) {
    notFound();
  }

  return <PaymentDetailAdmin payment={data} />;
};

export default AdminPaymentDetailPage;