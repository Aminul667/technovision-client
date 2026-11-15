import z from "zod";

export const promoFormSchema = z
  .object({
    title: z.string().min(1, "Promo title is required"),
    type: z.enum(["PERCENT", "FIXED"], {
      message: "Promo type must be PERCENT or FIXED.",
    }),
    value: z.number().min(0, "Promo value is required"),
    icon: z.string().min(1, "Promo icon is required"),
    actionUrl: z
      .url("Please enter a valid URL")
      .optional()
      .or(z.literal("")),
    startsAt: z.string().optional(),
    endsAt: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === "PERCENT" && data.value > 100) {
      ctx.addIssue({
        code: "custom",
        path: ["value"],
        message: "Percentage value cannot exceed 100",
      });
    }
    if (
      data.startsAt &&
      data.endsAt &&
      new Date(data.endsAt) <= new Date(data.startsAt)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["endsAt"],
        message: "End date must be after the start date",
      });
    }
  });

export type TPromoForm = z.infer<typeof promoFormSchema>;

export type TPromoPayload = {
  title: string;
  type: "PERCENT" | "FIXED";
  value: number;
  icon: string;
  actionUrl?: string;
  startsAt?: string;
  endsAt?: string;
};

export type TPromoFeaturePayload = {
  isFeatured: boolean;
};

export type TPromoStatusPayload = {
  status: "ACTIVE" | "INACTIVE";
};