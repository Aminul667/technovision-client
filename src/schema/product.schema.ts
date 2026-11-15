/* eslint-disable @typescript-eslint/no-explicit-any */
import z from "zod";
import { requiredPositiveFloat, requiredPositiveInt, requiredString } from "./global.schema";
import { categoryValues } from "@/constants/constant";

export const productSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z
    .string()
    .default("")
    .refine((val) => val.replace(/<[^>]*>/g, "").trim().length > 0, {
      message: "Description is required",
    }),
  startingFromPrice: requiredPositiveInt("Price must be a positive integer"),
  averageRating: requiredPositiveFloat(
    "Average rating must be a non-negative number",
  ),
  thumbnail: requiredString("Thumbnail is required").refine(
    (val) => {
      try {
        new URL(val ?? "");
        return true;
      } catch {
        return false;
      }
    },
    { message: "Thumbnail must be a valid URL" },
  ),
  tags: z.array(z.string()).default([]),

  categoryId: requiredString("Category is required"),
  brandId: requiredString("Brand is required"),
});

export const categorySchema = z.object({
  name: z.string().min(1, "Category name is required"),
  image: z.string().optional(),
  categoryType: z.preprocess(
    (val) => (typeof val === "string" && val.trim() === "" ? undefined : val),
    z
      .string()
      .optional()
      .refine(
        (val): val is string => !!val && categoryValues.includes(val as any),
        {
          message: "Gender is required",
        },
      ),
  ),
});

export const brandSchema = z.object({
  name: z.string().min(1, "Brand name is required"),
  image: z.string().optional(),
});

export const colorSchema = z.object({
  name: z.string().min(1, "Color name is required"),
  code: z.string().min(1, "Color code is required"),
});

export type TColor = z.infer<typeof colorSchema>;
export type TBrand = z.infer<typeof brandSchema>;
export type TCategory = z.infer<typeof categorySchema>;
export type TProduct = z.infer<typeof productSchema>;
