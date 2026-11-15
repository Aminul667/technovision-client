import { env } from "@/env";
import {
  TAdminInvitation,
  TVerifiedInvitation,
} from "@/types/adminInvitation.type";
import { cookies } from "next/headers";

const API_URL = env.API_URL;
const BASE = `${API_URL}/admin-invitations`;

type TResult<T> =
  | { data: T; error: null }
  | {
      data: null;
      error: {
        message: string;
        status?: number;
        errorMessages?: { path: string; message: string }[];
      };
    };

/**
 * Small fetch wrapper: forwards the session cookie (needed for the super-admin
 * endpoints; harmless on the public ones) and normalises errors to
 * `{ data: null, error: { message } }` like the other services.
 */
const request = async <T>(
  path: string,
  init: RequestInit & { next?: { tags?: string[] } } = {},
  fallbackMessage = "Something went wrong",
): Promise<TResult<T>> => {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${BASE}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        Cookie: cookieStore.toString(),
        ...init.headers,
      },
    });

    const json = await res.json().catch(() => null);
    if (!res.ok) {
      return {
        data: null,
        error: {
          message: json?.message ?? fallbackMessage,
          status: res.status,
          errorMessages: json?.errorMessages,
        },
      };
    }
    return { data: (json?.data ?? json) as T, error: null };
  } catch (err) {
    console.error(`[adminInvitation] ${path} failed`, err);
    return {
      data: null,
      error: { message: err instanceof Error ? err.message : fallbackMessage },
    };
  }
};

// ---- Super admin ----

const getInvitations = () =>
  request<TAdminInvitation[]>(
    "",
    { cache: "no-store" },
    "Failed to load invitations",
  );

const createInvitation = (payload: { email: string; name?: string }) =>
  request<TAdminInvitation>(
    "",
    { method: "POST", body: JSON.stringify(payload) },
    "Failed to send invitation",
  );

const resendInvitation = (id: string) =>
  request<TAdminInvitation>(
    `/${id}/resend`,
    { method: "POST" },
    "Failed to resend invitation",
  );

const revokeInvitation = (id: string) =>
  request<TAdminInvitation>(
    `/${id}`,
    { method: "DELETE" },
    "Failed to revoke invitation",
  );

// ---- Public (accept page) ----

const verifyInvitation = (token: string) =>
  request<TVerifiedInvitation>(
    `/verify?token=${encodeURIComponent(token)}`,
    { cache: "no-store" },
    "This invitation link is invalid.",
  );

const acceptInvitation = (payload: {
  token: string;
  name: string;
  password: string;
}) =>
  request<{ email: string }>(
    "/accept",
    { method: "POST", body: JSON.stringify(payload) },
    "Failed to create your account",
  );

export const adminInvitationService = {
  getInvitations,
  createInvitation,
  resendInvitation,
  revokeInvitation,
  verifyInvitation,
  acceptInvitation,
};
