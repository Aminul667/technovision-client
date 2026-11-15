import z from "zod";

export const requiredString = (message: string) =>
  z
    .string()
    .optional()
    .refine((val) => typeof val === "string" && val.trim().length > 0, {
      message,
    });

export const requiredPositiveInt = (message: string) =>
  z
    .any()
    .refine(
      (val) =>
        val !== undefined && val !== null && val !== "" && !isNaN(Number(val)),
      { message },
    )
    .transform((val) => Number(val))
    .refine((val) => Number.isInteger(val) && val > 0, { message });

export const requiredPositiveFloat = (message: string) =>
  z
    .any()
    .refine(
      (val) =>
        val !== undefined && val !== null && val !== "" && !isNaN(Number(val)),
      { message },
    )
    .transform((val) => Number(val))
    .refine((val) => val >= 0, { message });
