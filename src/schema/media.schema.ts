import z from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export const uploadMediaValidationSchema = z.object({
  files: z
    .array(
      z.object({
        mimetype: z.string().refine((type) => ALLOWED_TYPES.includes(type), {
          message: "Only JPEG, PNG, WebP, and GIF images are allowed.",
        }),
        size: z.number().max(MAX_FILE_SIZE, {
          message: "Each file must be under 5MB.",
        }),
      }),
    )
    .min(1, { message: "At least one image is required." })
    .max(5, { message: "Maximum 5 images can be uploaded at a time." }),
});

export type TMedia = z.infer<typeof uploadMediaValidationSchema>;
