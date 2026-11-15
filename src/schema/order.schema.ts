import z from "zod";

export const ORDER_STATUSES = [
  "PENDING",
  "PAID",
  "SHIPPED",
  "COMPLETED",
  "CANCELLED",
  "REFUNDED",
] as const;

export const updateOrderStatusSchema = z
  .object({
    status: z.enum(ORDER_STATUSES),
    trackingNumber: z.string().trim().optional(),
    carrier: z.string().trim().optional(),
    trackingLink: z.url("Please enter a valid tracking URL").optional(),
    deliveryType: z
      .string()
      .trim()
      .min(1, "Delivery type cannot be empty")
      .optional(),
  })
  .superRefine((data, ctx) => {
    if (data.status === "SHIPPED") {
      if (!data.trackingNumber || data.trackingNumber.trim() === "") {
        ctx.addIssue({
          code: "custom",
          path: ["trackingNumber"],
          message: "Tracking number is required when marking as shipped",
        });
      }
      if (!data.carrier || data.carrier.trim() === "") {
        ctx.addIssue({
          code: "custom",
          path: ["carrier"],
          message: "Carrier is required when marking as shipped",
        });
      }
    }
  });

export type TUpdateOrderStatus = z.infer<typeof updateOrderStatusSchema>;

// Note to the customer + device serials (PATCH /order/admin/:id/details).
// null clears a field.
export const orderDetailsSchema = z
  .object({
    customerNote: z
      .string()
      .trim()
      .max(2000, "Note must be 2000 characters or fewer")
      .nullable(),
    serials: z
      .array(
        z.object({
          key: z
            .string()
            .trim()
            .min(1, "Label is required")
            .max(100, "Label must be 100 characters or fewer"),
          value: z
            .string()
            .trim()
            .min(1, "Value is required")
            .max(255, "Value must be 255 characters or fewer"),
        }),
      )
      .max(30, "You can add up to 30 entries")
      .nullable(),
  })
  .superRefine((data, ctx) => {
    const seen = new Set<string>();
    data.serials?.forEach((s, i) => {
      const k = s.key.toLowerCase();
      if (seen.has(k)) {
        ctx.addIssue({
          code: "custom",
          path: ["serials", i, "key"],
          message: `"${s.key}" is listed more than once`,
        });
      }
      seen.add(k);
    });
  });

export type TOrderDetailsInput = z.infer<typeof orderDetailsSchema>;

export const issueRefundSchema = z.object({
  amount: z
    .number("Amount must be a number")
    .positive("Amount must be greater than 0")
    .optional(),
  reason: z
    .string()
    .trim()
    .max(1000, "Reason must be 1000 characters or fewer")
    .optional(),
  restock: z
    .array(
      z.object({
        orderItemId: z.string().min(1),
        quantity: z.number().int().min(1),
      }),
    )
    .optional(),
});

export type TIssueRefund = z.infer<typeof issueRefundSchema>;

export const createOrderNoteSchema = z.object({
  body: z
    .string()
    .trim()
    .min(1, "Note cannot be empty")
    .max(2000, "Note must be 2000 characters or fewer"),
});

export type TCreateOrderNote = z.infer<typeof createOrderNoteSchema>;