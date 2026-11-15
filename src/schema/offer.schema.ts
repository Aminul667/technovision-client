import z from "zod";

export const offerSchema = z.object({
  name: z.string().min(1, "Offer name is required"),
  type: z.enum(["PERCENTAGE", "FIXED_AMOUNT"], {
    message: "Offer type must be PERCENTAGE or FIXED_AMOUNT.",
  }),
  value: z.number().min(0, "Offer value is required"),
});

export const assignOfferSchema = z.object({
  variantIds: z
    .array(z.string().min(1))
    .min(1, "At least one variant ID is required."),
  startsAt: z.string().datetime("A valid start date is required."),
  endsAt: z.string().datetime("A valid end date is required.").optional(),
});

export const assignOfferFormSchema = z.object({
  offerId: z.string().min(1, "Please select an offer"),
  startsAt: z.string().min(1, "Start date is required"),
  endsAt: z.string().optional(),
});

export const unassignOfferSchema = z.object({
  variantIds: z
    .array(z.string().min(1))
    .min(1, "At least one variant ID is required."),
});

export type TOffer = z.infer<typeof offerSchema>;
export type TAssignOffer = z.infer<typeof assignOfferSchema>;
export type TAssignOfferForm = z.infer<typeof assignOfferFormSchema>;
export type TUnassignOffer = z.infer<typeof unassignOfferSchema>;
