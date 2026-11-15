"use server";

import {
  mediaService,
  TConfirmUploadFile,
  TUploadRequestFile,
} from "@/services/media.service";
import { revalidateTag } from "next/cache";

// Only small JSON goes through these actions. The file bytes go straight from
// the browser to R2 (see src/lib/upload-media.ts).
export const createMediaUploadUrls = async (files: TUploadRequestFile[]) => {
  return await mediaService.createUploadUrls(files);
};

export const confirmMediaUploads = async (files: TConfirmUploadFile[]) => {
  const res = await mediaService.confirmUploads(files);
  if (!res?.error) {
    revalidateTag("media", "default");
  }
  return res;
};

export const deleteMedia = async (mediaId: string) => {
  const res = await mediaService.deleteMedia(mediaId);
  if (!res?.error) {
    revalidateTag("media", "default");
  }
  return res;
};

export const getAllMedia = async () => {
  return await mediaService.getAllMedia();
};
