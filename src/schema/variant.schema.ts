import z from "zod";
import {
  requiredPositiveFloat,
  requiredPositiveInt
} from "./global.schema";
import { productConditionValues } from "@/constants/productCondition";

const urlSchema = z
  .url("Must be a valid URL")
  .refine((url) => /^https?:\/\//.test(url), {
    message: "URL must use HTTP or HTTPS protocol",
  });

export const variantSchema = z.object({
  sku: z.string().min(1, "Sku is required"),
  model: z.string().min(1, "Model is required"),
  colorName: z.string().optional(),
  colorCode: z.string().optional(),
  price: requiredPositiveFloat("Price must be a non-negative number"),
  stock: requiredPositiveInt("Stock must be a positive number"),
  ram: z.string().optional(),
  storage: z.string().optional(),
  processor: z.string().optional(),
  screenSize: z.string().optional(),
  cpuCore: z.string().optional(),
  gpuCore: z.string().optional(),
  condition: z.enum(productConditionValues).default("New"),
  others: z.record(z.string(), z.unknown()).optional(),
  images: z
    .array(urlSchema, { error: "Images must be an array" })
    .min(1, "At least one image is required")
    .max(10, "Maximum 5 images allowed"),
});

export type TVariant = z.infer<typeof variantSchema>;

// sku: [name] - [year] - [brand] - [model] - [color]
// Stock Keeping Unit
