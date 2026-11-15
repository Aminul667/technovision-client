import { env } from "@/env";
import { cookies } from "next/headers";

const API_URL = env.API_URL;

export type TUploadRequestFile = {
  fileName: string;
  contentType: string;
  size: number;
};

export type TUploadTarget = {
  key: string;
  uploadUrl: string;
  publicUrl: string;
  contentType: string;
  size: number;
  expiresIn: number;
};

export type TConfirmUploadFile = {
  key: string;
  fileName?: string;
};

const postJson = async (path: string, body: unknown, fallback: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}${path}`, {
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
        error: { message: error?.message ?? fallback, status: res.status },
      };
    }

    const data = await res.json();
    return { data: data, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: { message: `Error: ${fallback}` } };
  }
};

/** Step 1 of the direct upload: ask the backend for presigned R2 PUT URLs. */
const createUploadUrls = (files: TUploadRequestFile[]) =>
  postJson("/media/upload-urls", { files }, "Unable to prepare upload");

/** Step 3: tell the backend which keys were uploaded so it can verify and save them. */
const confirmUploads = (files: TConfirmUploadFile[]) =>
  postJson("/media", { files }, "Unable to save uploaded media");

const getAllMedia = async () => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/media`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
      next: { tags: ["media"] },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to fetch media",
          status: res.status,
        },
      };
    }

    const data = await res.json();
    return { data: data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to fetch media" },
    };
  }
};

const deleteMedia = async (mediaId: string) => {
  try {
    const cookieStore = await cookies();

    const res = await fetch(`${API_URL}/media/${mediaId}`, {
      method: "DELETE",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => null);
      return {
        data: null,
        error: {
          message: error?.message ?? "Failed to delete media",
          status: res.status,
        },
      };
    }

    const data = await res.json();
    return { data: data, error: null };
  } catch (err) {
    console.error(err);
    return {
      data: null,
      error: { message: "Error: Unable to delete media" },
    };
  }
};

export const mediaService = {
  createUploadUrls,
  confirmUploads,
  getAllMedia,
  deleteMedia,
};
