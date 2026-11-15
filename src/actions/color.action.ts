"use server";

import { TColor } from "@/schema";
import { colorService } from "@/services/color.service";
import { revalidateTag } from "next/cache";

export const getColors = async (
  params?: Record<string, string | string[] | undefined>,
) => {
  return await colorService.getColors(params);
};

export const createColor = async (data: TColor) => {
  const res = await colorService.createColor(data);
  if (!res?.error) {
    revalidateTag("colors", "default");
  }
  return res;
};

export const editColor = async (colorId: string, data: TColor) => {
  const res = await colorService.updateColor(colorId, data);
  if (!res?.error) {
    revalidateTag("colors", "default");
  }
  return res;
};

export const deleteColor = async (colorId: string) => {
  const res = await colorService.deleteColor(colorId);

  if (!res?.error) {
    revalidateTag("colors", "default");
  }

  return res;
};


