import {
  TCreateOrderNote,
  TIssueRefund,
  TShippingFormValue,
  TUpdateOrderStatus,
  TOrderDetailsInput,
} from "@/schema";
import {
  TAdminOrderDetailResponse,
  TAdminOrdersResponse,
  TAdminPaymentDetailResponse,
  TAdminPaymentsResponse,
  TCreateOrderResponse,
  TIssueRefundResult,
  TOrder,
  TOrderDetail,
  TUserPaymentDetail,
  TUserPaymentsResponse,
} from "@/types/order.type";
import { cookies } from "next/headers";
import { env } from "@/env";

const API_URL = env.API_URL;

const createOrder = async (shippingData: TShippingFormValue) => {
  try {
    const cookieStore = await cookies();

    const {
      billingSameAsShipping,
      billingStreet,
      billingCity,
      billingCountry,
      billingPostalCode,
      ...shippingFields
    } = shippingData;

    const body = billingSameAsShipping
      ? { ...shippingFields, billingSameAsShipping: true }
      : {
          ...shippingFields,
          billingSameAsShipping: false,
          billingStreet,
          billingCity,
          billingCountry: billingCountry || "UK",
          billingPostalCode,
        };

    const res = await fetch(`${API_URL}/order`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to create order",
          status: res.status,
          errorMessages: error?.errorMessages as
            | { path: string; message: string }[]
            | undefined,
        },
      };
    }

    const { data }: { data: TCreateOrderResponse } = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to create order" },
    };
  }
};

const getOrders = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/order`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["orders"] },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to fetch orders",
          status: res.status,
        },
      };
    }

    const { data }: { data: TOrder[] } = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to fetch orders" },
    };
  }
};

const getOrderById = async (orderId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/order/${orderId}`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["order"] },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to fetch the order",
          status: res.status,
        },
      };
    }

    const { data }: { data: TOrderDetail } = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to fetch the order" },
    };
  }
};

const getPaymentDetail = async (orderId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/order/payments/${orderId}`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["payment"] },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to fetch the payment detail",
          status: res.status,
        },
      };
    }

    const { data }: { data: TUserPaymentDetail } = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to fetch the payment detail" },
    };
  }
};

const getOrdersForAdmin = async (
  params?: Record<string, string | string[] | undefined>,
) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/order/admin`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;

        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v !== "") url.searchParams.append(key, v);
          });
        } else {
          url.searchParams.append(key, value);
        }
      });
    }

    const requestedUrl = url.toString();
    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["admin-orders"] },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[getOrdersForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
        stack?: string;
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ?? errObj.error?.message ?? "Failed to fetch orders",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
          errorMessages: errObj.errorMessages,
          rawBody: rawBody || null,
          stack: errObj.stack,
        },
      };
    }

    const data: TAdminOrdersResponse = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error("[getOrdersForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error ? err.message : "Error: Unable to fetch orders",
      },
    };
  }
};

const getPaymentHistory = async (
  params?: Record<string, string | string[] | undefined>,
) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/order/payments`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;

        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v !== "") url.searchParams.append(key, v);
          });
        } else {
          url.searchParams.append(key, value);
        }
      });
    }

    const requestedUrl = url.toString();
    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["user-payments"] },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[getPaymentHistory] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
        stack?: string;
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to fetch payment history",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
          errorMessages: errObj.errorMessages,
          rawBody: rawBody || null,
          stack: errObj.stack,
        },
      };
    }

    const data: TUserPaymentsResponse = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error("[getPaymentHistory] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to fetch payment history",
      },
    };
  }
};

const getPaymentHistoryForAdmin = async (
  params?: Record<string, string | string[] | undefined>,
) => {
  try {
    const cookieStore = await cookies();
    const url = new URL(`${API_URL}/order/admin/payments`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;

        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v !== "") url.searchParams.append(key, v);
          });
        } else {
          url.searchParams.append(key, value);
        }
      });
    }

    const requestedUrl = url.toString();
    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["admin-payments"] },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[getPaymentHistoryForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
        stack?: string;
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to fetch payment history",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
          errorMessages: errObj.errorMessages,
          rawBody: rawBody || null,
          stack: errObj.stack,
        },
      };
    }

    const data: TAdminPaymentsResponse = await res.json();
    return { data, error: null };
  } catch (err) {
    console.error("[getPaymentHistoryForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to fetch payment history",
      },
    };
  }
};

const getPaymentDetailForAdmin = async (orderId: string) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/order/admin/payments/${orderId}`;

    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["admin-payment", `admin-payment:${orderId}`] },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[getPaymentDetailForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
        stack?: string;
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to fetch the payment detail",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
          errorMessages: errObj.errorMessages,
          rawBody: rawBody || null,
          stack: errObj.stack,
        },
      };
    }

    const json: TAdminPaymentDetailResponse = await res.json();
    return { data: json.data, error: null };
  } catch (err) {
    console.error("[getPaymentDetailForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to fetch the payment detail",
      },
    };
  }
};

const getOrderByIdForAdmin = async (orderId: string) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/order/admin/${orderId}`;

    const res = await fetch(requestedUrl, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["admin-order", `admin-order:${orderId}`] },
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[getOrderByIdForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
        stack?: string;
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ?? errObj.error?.message ?? "Failed to fetch the order",
          status: res.status,
          statusText: res.statusText,
          url: requestedUrl,
          errorMessages: errObj.errorMessages,
          rawBody: rawBody || null,
          stack: errObj.stack,
        },
      };
    }

    const json: TAdminOrderDetailResponse = await res.json();
    return { data: json.data, error: null };
  } catch (err) {
    console.error("[getOrderByIdForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error ? err.message : "Error: Unable to fetch the order",
      },
    };
  }
};

const updateOrderStatusForAdmin = async (
  orderId: string,
  payload: TUpdateOrderStatus,
) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/order/admin/${orderId}/status`;

    const body: Record<string, unknown> = { status: payload.status };
    if (payload.trackingNumber && payload.trackingNumber.trim() !== "") {
      body.trackingNumber = payload.trackingNumber.trim();
    }
    if (payload.carrier && payload.carrier.trim() !== "") {
      body.carrier = payload.carrier.trim();
    }
    if (payload.trackingLink && payload.trackingLink.trim() !== "") {
      body.trackingLink = payload.trackingLink.trim();
    }
    if (payload.deliveryType && payload.deliveryType.trim() !== "") {
      body.deliveryType = payload.deliveryType.trim();
    }

    const res = await fetch(requestedUrl, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[updateOrderStatusForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to update order status",
          status: res.status,
          errorMessages: errObj.errorMessages,
        },
      };
    }

    const json = await res.json();
    return { data: json?.data ?? json, error: null };
  } catch (err) {
    console.error("[updateOrderStatusForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error
            ? err.message
            : "Error: Unable to update order status",
      },
    };
  }
};

// PATCH note-to-customer + serials. Both fields are always sent (null clears).
const updateOrderDetailsForAdmin = async (
  orderId: string,
  payload: TOrderDetailsInput,
) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/order/admin/${orderId}/details`;

    const res = await fetch(requestedUrl, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(payload),
    });

    const json = await res.json().catch(() => null);
    if (!res.ok) {
      const errObj = (json ?? {}) as {
        message?: string;
        errorMessages?: { path: string; message: string }[];
      };
      return {
        data: null,
        error: {
          message: errObj.message ?? "Failed to save order details",
          status: res.status,
          errorMessages: errObj.errorMessages,
        },
      };
    }
    return { data: json?.data ?? json, error: null };
  } catch (err) {
    console.error("[updateOrderDetailsForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error ? err.message : "Unable to save order details",
      },
    };
  }
};

const issueRefundForAdmin = async (orderId: string, payload: TIssueRefund) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/order/admin/${orderId}/refund`;

    const body: Record<string, unknown> = {};
    if (payload.amount !== undefined) body.amount = payload.amount;
    if (payload.reason && payload.reason.trim() !== "") {
      body.reason = payload.reason.trim();
    }
    if (payload.restock && payload.restock.length > 0) {
      body.restock = payload.restock;
    }

    const res = await fetch(requestedUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[issueRefundForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to issue refund",
          status: res.status,
          errorMessages: errObj.errorMessages,
        },
      };
    }

    const json = await res.json();
    return { data: (json?.data ?? json) as TIssueRefundResult, error: null };
  } catch (err) {
    console.error("[issueRefundForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error ? err.message : "Error: Unable to issue refund",
      },
    };
  }
};

const createOrderNoteForAdmin = async (
  orderId: string,
  payload: TCreateOrderNote,
) => {
  try {
    const cookieStore = await cookies();
    const requestedUrl = `${API_URL}/order/admin/${orderId}/notes`;

    const res = await fetch(requestedUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
      },
      body: JSON.stringify({ body: payload.body.trim() }),
    });

    if (!res.ok) {
      const rawBody = await res.text().catch(() => "");
      let parsed: unknown = null;
      try {
        parsed = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        parsed = null;
      }

      console.error("[createOrderNoteForAdmin] backend error", {
        url: requestedUrl,
        status: res.status,
        statusText: res.statusText,
        body: parsed ?? rawBody,
      });

      const errObj = (parsed ?? {}) as {
        message?: string;
        error?: { message?: string };
        errorMessages?: { path: string; message: string }[];
      };

      return {
        data: null,
        error: {
          message:
            errObj.message ??
            errObj.error?.message ??
            "Failed to add note",
          status: res.status,
          errorMessages: errObj.errorMessages,
        },
      };
    }

    const json = await res.json();
    return { data: json?.data ?? json, error: null };
  } catch (err) {
    console.error("[createOrderNoteForAdmin] fetch threw", err);
    return {
      data: null,
      error: {
        message:
          err instanceof Error ? err.message : "Error: Unable to add note",
      },
    };
  }
};

export type TOrderStats = {
  total: number;
  toShip: number;
  shipped: number;
  completed: number;
  cancelled: number;
  refunded: number;
  revenueAllTime: number;
  revenueLast30Days: number;
};

// Headline numbers for the admin orders page (always fresh).
const getOrderStatsForAdmin = async (): Promise<{
  data: TOrderStats | null;
  error: { message: string } | null;
}> => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${API_URL}/order/admin/stats`, {
      headers: { Cookie: cookieStore.toString() },
      cache: "no-store",
    });
    if (!res.ok) {
      return { data: null, error: { message: "Failed to fetch order stats" } };
    }
    const json = await res.json();
    return { data: json?.data ?? null, error: null };
  } catch {
    return { data: null, error: { message: "Failed to fetch order stats" } };
  }
};

export type TPaymentStats = {
  collected: number;
  paidOrders: number;
  refunded: number;
  refundedOrders: number;
  net: number;
  collectedLast30Days: number;
  paidOrdersLast30Days: number;
};

// Headline numbers for the admin payments page (always fresh).
const getPaymentStatsForAdmin = async (): Promise<{
  data: TPaymentStats | null;
  error: { message: string } | null;
}> => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${API_URL}/order/admin/payments/stats`, {
      headers: { Cookie: cookieStore.toString() },
      cache: "no-store",
    });
    if (!res.ok) {
      return { data: null, error: { message: "Failed to fetch payment stats" } };
    }
    const json = await res.json();
    return { data: json?.data ?? null, error: null };
  } catch {
    return { data: null, error: { message: "Failed to fetch payment stats" } };
  }
};

export const orderService = {
  getPaymentStatsForAdmin,
  getOrderStatsForAdmin,
  createOrder,
  getOrders,
  getOrderById,
  getPaymentDetail,
  getPaymentHistory,
  getOrdersForAdmin,
  getPaymentHistoryForAdmin,
  getPaymentDetailForAdmin,
  getOrderByIdForAdmin,
  updateOrderStatusForAdmin,
  updateOrderDetailsForAdmin,
  issueRefundForAdmin,
  createOrderNoteForAdmin,
};
