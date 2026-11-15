import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().refine((val) => val.includes("@"), {
    message: "Invalid email address",
  }),
  subject: z.string().min(1, "Please choose a subject"),
  message: z.string().min(10, "Please enter at least 10 characters"),
});

export type TContactFormValue = z.infer<typeof contactSchema>;