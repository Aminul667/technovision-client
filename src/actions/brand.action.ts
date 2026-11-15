"use server";

import { TBrand } from "@/schema";
import { brandService } from "@/services/brand.service";
import { revalidateTag } from "next/cache";

export const editBrand = async (brandId: string, data: TBrand) => {
  const res = await brandService.updateBrand(brandId, data);
  if (!res?.error) {
    revalidateTag("brands", "default");
  }
  return res;
};

export const createBrand = async (data: TBrand) => {
  const res = await brandService.createBrand(data);
  if (!res?.error) {
    revalidateTag("brands", "default");
  }
  return res;
};

export const deleteBrand = async (brandId: string) => {
  const res = await brandService.deleteBrand(brandId);

  if (!res?.error) {
    revalidateTag("brands", "default");
  }

  return res;
};

export const reorderBrands = async (orderedIds: string[]) => {
  const res = await brandService.reorderBrands(orderedIds);
  if (!res?.error) {
    revalidateTag("brands", "default");
  }
  return res;
};
