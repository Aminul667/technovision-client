import { env } from "@/env";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// Streams an invoice PDF from the API to the browser. The browser can't call
// the API directly (the session cookie lives on the frontend's domain), so
// this route forwards the cookie. Authorisation is enforced by the API:
// customers can only fetch their own invoices, admins any.
//
//   GET /api/invoice/:orderId                 → customer's own invoice
//   GET /api/invoice/:orderId?scope=admin     → admin view of any invoice
//   …&download=1                              → save instead of display

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ orderId: string }> },
) {
  const { orderId } = await params;
  if (!UUID.test(orderId)) {
    return NextResponse.json({ message: "Invalid order ID" }, { status: 400 });
  }

  const search = request.nextUrl.searchParams;
  const base =
    search.get("scope") === "admin"
      ? `${env.API_URL}/order/admin/payments/${orderId}/invoice`
      : `${env.API_URL}/order/payments/${orderId}/invoice`;
  const url = search.get("download") ? `${base}?download=1` : base;

  const cookieStore = await cookies();
  const res = await fetch(url, {
    headers: { Cookie: cookieStore.toString() },
    cache: "no-store",
  });

  if (!res.ok) {
    const error = await res.json().catch(() => null);
    return NextResponse.json(
      { message: error?.message ?? "Could not load the invoice." },
      { status: res.status },
    );
  }

  return new NextResponse(res.body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        res.headers.get("Content-Disposition") ?? "inline; filename=invoice.pdf",
      "Cache-Control": "private, no-store",
    },
  });
}
