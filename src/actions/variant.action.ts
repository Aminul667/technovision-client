"use server";

import { TVariant } from "@/schema";
import { variantService } from "@/services/variant.service";
import { updateTag } from "next/cache";

// Inline edits (stock, price, color, condition) from the product table. The
// update endpoint is a full PUT, so we fetch the complete variant first and
// override only the supplied fields to avoid wiping the rest of the variant.
export const updateVariantInline = async (
  variantId: string,
  values: {
    stock: number;
    price: number;
    colorName?: string | null;
    colorCode?: string | null;
    condition?: TVariant["condition"];
  },
) => {
  const current = await variantService.getVariantById(variantId);
  if (current.error || !current.data?.data) {
    return {
      data: null,
      error: current.error ?? { message: "Variant not found" },
    };
  }

  const v = current.data.data;
  const payload: TVariant = {
    sku: v.sku ?? "",
    model: v.model,
    colorName: values.colorName ?? v.colorName ?? "",
    colorCode: values.colorCode ?? v.colorCode ?? "",
    price: values.price,
    stock: values.stock,
    ram: v.ram ?? "",
    storage: v.storage ?? "",
    processor: v.processor ?? "",
    screenSize: v.screenSize ?? "",
    cpuCore: v.cpuCore ?? "",
    gpuCore: v.gpuCore ?? "",
    condition: values.condition ?? v.condition,
    others: v.others ?? undefined,
    images: v.images,
  };

  const res = await variantService.updateVariant(variantId, payload);
  if (!res?.error) {
    updateTag("variants");
    updateTag("variant");
    updateTag("products");
  }
  return res;
};

// RAM / storage / screen-size filter lists are built from variant values, so
// any change to a variant's values must refresh them too.
export const createVariant = async (data: TVariant) => {
  const res = await variantService.createVariant(data);
  updateTag("variants");
  updateTag("filter-options");
  return res;
};

export const updateVariant = async (variantId: string, data: TVariant) => {
  const res = await variantService.updateVariant(variantId, data);
  updateTag("variants");
  updateTag("variant");
  updateTag("filter-options");
  return res;
};

export const softDeleteVariant = async (variantId: string) => {
  const res = await variantService.softDeleteVariant(variantId);
  updateTag("variants");
  updateTag("filter-options");
  return res;
};

export const deleteVariant = async (variantId: string) => {
  const res = await variantService.deleteVariant(variantId);
  updateTag("variants");
  updateTag("filter-options");
  return res;
};

export const toggleVariantStatus = async (
  variantId: string,
  activeStatus: boolean,
) => {
  const res = await variantService.toggleVariantStatus(variantId, activeStatus);
  if (!res?.error) {
    updateTag("variants");
    updateTag("variant");
    updateTag("products");
  }
  return res;
};