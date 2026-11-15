import z from "zod";

export const USER_STATUSES = ["ACTIVE", "SUSPENDED", "BANNED"] as const;

export const updateUserStatusSchema = z.object({
  status: z.enum(USER_STATUSES),
  reason: z
    .string()
    .trim()
    .max(500, "Reason must be 500 characters or fewer")
    .optional(),
});

export type TUpdateUserStatus = z.infer<typeof updateUserStatusSchema>;
