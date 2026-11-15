"use server";

import { TAssignOffer, TOffer, TUnassignOffer } from "@/schema";
import { offerService } from "@/services/offer.service";
import { revalidateTag } from "next/cache";

export const getOffers = async () => {
  return offerService.getOffers();
};

export const assignOffer = async (offerId: string, data: TAssignOffer) => {
  const res = await offerService.assignOffer(offerId, data);
  if (!res?.error) {
    revalidateTag("offers", "default");
    revalidateTag("offer", "default");
  }
  return res;
};

export const createOffer = async (data: TOffer) => {
  const res = await offerService.createOffer(data);
  if (!res?.error) {
    revalidateTag("offers", "default");
  }
  return res;
};

export const updateOffer = async (offerId: string, data: TOffer) => {
  const res = await offerService.updateOffer(offerId, data);
  if (!res?.error) {
    revalidateTag("offers", "default");
    revalidateTag("offer", "default");
  }
  return res;
};

export const unassignOffer = async (
  offerId: string,
  data: TUnassignOffer
) => {
  const res = await offerService.unassignOffer(offerId, data);
  if (!res?.error) {
    revalidateTag("offers", "default");
    revalidateTag("offer", "default");
  }
  return res;
};

export const deleteOffer = async (offerId: string) => {
  const res = await offerService.deleteOffer(offerId);
  if (!res?.error) {
    revalidateTag("offers", "default");
  }
  return res;
};