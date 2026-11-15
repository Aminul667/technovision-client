"use server";

import {
  TPromoFeaturePayload,
  TPromoPayload,
  TPromoStatusPayload,
} from "@/schema";
import { promoService } from "@/services/promo.service";
import { revalidateTag } from "next/cache";

export const createPromo = async (data: TPromoPayload) => {
  const res = await promoService.createPromo(data);
  if (!res?.error) {
    revalidateTag("promos", "default");
  }
  return res;
};

export const updatePromo = async (promoId: string, data: TPromoPayload) => {
  const res = await promoService.updatePromo(promoId, data);
  if (!res?.error) {
    revalidateTag("promos", "default");
  }
  return res;
};

export const featurePromo = async (
  promoId: string,
  data: TPromoFeaturePayload,
) => {
  const res = await promoService.featurePromo(promoId, data);
  if (!res?.error) {
    revalidateTag("promos", "default");
  }
  return res;
};

export const changePromoStatus = async (
  promoId: string,
  data: TPromoStatusPayload,
) => {
  const res = await promoService.changePromoStatus(promoId, data);
  if (!res?.error) {
    revalidateTag("promos", "default");
  }
  return res;
};

export const deletePromo = async (promoId: string) => {
  const res = await promoService.deletePromo(promoId);
  if (!res?.error) {
    revalidateTag("promos", "default");
  }
  return res;
};