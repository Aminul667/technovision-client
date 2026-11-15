/* eslint-disable @typescript-eslint/no-explicit-any */
import z from "zod";

export const loginSchema = z.object({
  email: z.string().refine((val) => val.includes("@"), {
    message: "Invalid email address",
  }),

  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().refine((val) => val.includes("@"), {
    message: "Invalid email address",
  }),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().refine((val) => val.includes("@"), {
    message: "Invalid email address",
  }),
});

export const resetPasswordSchema = z
  .object({
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type TLoginFormValue = z.infer<typeof loginSchema>;

export type TSignUpFormValue = z.infer<typeof signUpSchema>;

export type TForgotPasswordFormValue = z.infer<typeof forgotPasswordSchema>;

export type TResetPasswordFormValue = z.infer<typeof resetPasswordSchema>;
