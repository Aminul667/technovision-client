import {
  confirmMediaUploads,
  createMediaUploadUrls,
} from "@/actions/media.action";
import type { TUploadTarget } from "@/services/media.service";

// Keep in sync with technovision-server/src/config/file.utils.ts (the server enforces these).
export const MEDIA_ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
];
export const MEDIA_MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_FILES_PER_REQUEST = 5;

export type TMediaItem = {
  id: string;
  url: string;
  key: string;
  provider: "R2" | "CLOUDINARY";
  alt: string | null;
  contentType: string | null;
  size: number | null;
  createdAt: string;
  updatedAt: string;
};

type TUploadResult = {
  data: TMediaItem[] | null;
  error: { message: string } | null;
};

const chunk = <T,>(items: T[], size: number) =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
    items.slice(i * size, i * size + size),
  );

const putToR2 = async (target: TUploadTarget, file: File) => {
  // Content-Type must match what was signed; the browser sets Content-Length.
  const res = await fetch(target.uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": target.contentType },
    body: file,
  });
  if (!res.ok) throw new Error(`Upload failed (${res.status})`);
};

const uploadBatch = async (files: File[]): Promise<TUploadResult> => {
  const urlsRes = await createMediaUploadUrls(
    files.map((f) => ({ fileName: f.name, contentType: f.type, size: f.size })),
  );
  if (urlsRes.error) return { data: null, error: urlsRes.error };

  const targets = (urlsRes.data?.data ?? []) as TUploadTarget[];
  if (targets.length !== files.length) {
    return { data: null, error: { message: "Unable to prepare upload" } };
  }

  const results = await Promise.allSettled(
    targets.map((target, i) => putToR2(target, files[i]!)),
  );

  const uploaded = targets
    .map((target, i) => ({ target, file: files[i]!, ok: results[i]!.status === "fulfilled" }))
    .filter((r) => r.ok);

  const failed = files.length - uploaded.length;
  if (uploaded.length === 0) {
    return { data: null, error: { message: "Upload failed. Please try again." } };
  }

  const confirmRes = await confirmMediaUploads(
    uploaded.map(({ target, file }) => ({ key: target.key, fileName: file.name })),
  );
  if (confirmRes.error) return { data: null, error: confirmRes.error };

  const saved = (confirmRes.data?.data ?? []) as TMediaItem[];
  return {
    data: saved,
    error: failed > 0 ? { message: `${failed} of ${files.length} files failed to upload.` } : null,
  };
};

/**
 * Upload files straight from the browser to Cloudflare R2:
 *   1. backend issues presigned PUT URLs (admin-only, validates type/size)
 *   2. browser PUTs each file to R2
 *   3. backend verifies the objects and saves the Media rows
 * Returns the saved media rows (whatever succeeded) plus an error, if any.
 */
export const uploadMediaFiles = async (input: File[] | FileList): Promise<TUploadResult> => {
  const files = Array.from(input);
  if (files.length === 0) {
    return { data: null, error: { message: "No files selected." } };
  }

  const invalid = files.find(
    (f) => !MEDIA_ALLOWED_TYPES.includes(f.type) || f.size > MEDIA_MAX_FILE_SIZE,
  );
  if (invalid) {
    return {
      data: null,
      error: {
        message: `"${invalid.name}" must be a JPEG, PNG, WebP, GIF or AVIF image under 5MB.`,
      },
    };
  }

  const saved: TMediaItem[] = [];
  const errors: string[] = [];

  for (const batch of chunk(files, MAX_FILES_PER_REQUEST)) {
    const res = await uploadBatch(batch);
    if (res.data) saved.push(...res.data);
    if (res.error) errors.push(res.error.message);
  }

  return {
    data: saved.length > 0 ? saved : null,
    error: errors.length > 0 ? { message: errors.join(" ") } : null,
  };
};
