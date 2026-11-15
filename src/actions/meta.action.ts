"use server";

import { TContactFormValue } from "@/schema";
import { metaService } from "@/services/meta.service";

export const submitContactForm = async (payload: TContactFormValue) => {
  return metaService.submitContact(payload);
};