import z from "zod";

// ISO-format UK postcode, e.g. "SW1A 1AA", "M1 1AE", "GIR 0AA" (case-insensitive).
const UK_POSTCODE_REGEX =
  /^(GIR ?0AA|[A-Za-z]{1,2}\d[A-Za-z\d]? ?\d[A-Za-z]{2})$/;

// Mirrors the server: optional "+" then 7–20 digits/spaces/brackets/dashes.
const PHONE_REGEX = /^\+?[\d\s()-]{7,20}$/;

export const checkoutSchema = z
  .object({
    shippingStreet: z
      .string()
      .trim()
      .min(1, "Street address is required")
      .max(255, "Street address must be 255 characters or fewer"),
    shippingCity: z
      .string()
      .trim()
      .min(1, "City is required")
      .max(100, "City must be 100 characters or fewer"),
    shippingCountry: z
      .string()
      .trim()
      .refine((v) => v.toUpperCase() === "UNITED KINGDOM" || v.toUpperCase() === "UK", {
        message: "We currently only ship within the United Kingdom",
      })
      .default("United Kingdom"),
    shippingPostalCode: z
      .string()
      .trim()
      .min(1, "Postal code is required")
      .regex(UK_POSTCODE_REGEX, "Enter a valid UK postcode (e.g. SW1A 1AA)"),
    contactNumber: z
      .string()
      .trim()
      .min(1, "Contact number is required")
      .regex(
        PHONE_REGEX,
        "Enter a valid phone number, e.g. +447123456789 or 07123456789"
      ),

    billingSameAsShipping: z.boolean().default(false),
    billingStreet: z.string().optional(),
    billingCity: z.string().optional(),
    billingCountry: z.string().optional(),
    billingPostalCode: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.billingSameAsShipping) return;

    if (!data.billingStreet || data.billingStreet.trim() === "") {
      ctx.addIssue({
        code: "custom",
        path: ["billingStreet"],
        message: "Street address is required",
      });
    }
    if (!data.billingCity || data.billingCity.trim() === "") {
      ctx.addIssue({
        code: "custom",
        path: ["billingCity"],
        message: "City is required",
      });
    }
    if (!data.billingPostalCode || data.billingPostalCode.trim() === "") {
      ctx.addIssue({
        code: "custom",
        path: ["billingPostalCode"],
        message: "Postal code is required",
      });
    }
  });

export type TCheckoutFormValue = z.infer<typeof checkoutSchema>;

// Kept for backwards compatibility with existing imports
export const shippingSchema = checkoutSchema;
export type TShippingFormValue = TCheckoutFormValue;
