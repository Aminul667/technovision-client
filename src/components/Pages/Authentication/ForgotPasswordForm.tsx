"use client";

import { AppForm } from "@/components/app-form/app-form";
import { Button } from "@/components/ui/button";
import { env } from "@/env";
import { authClient } from "@/lib/auth-client";
import { forgotPasswordSchema, TForgotPasswordFormValue } from "@/schema";
import { ArrowLeft, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import AuthLayout from "./AuthLayout";
import { AuthField } from "./AuthFields";

const ForgotPasswordForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (value: TForgotPasswordFormValue) => {
    const toastId = toast.loading("Sending reset link");
    const { email } = value;
    try {
      const { error } = await authClient.requestPasswordReset({
        email,
        redirectTo: `${env.NEXT_PUBLIC_FRONTEND_URL}/reset-password`,
      });

      if (error) {
        toast.error(error.message, { id: toastId });
        return;
      }

      // The backend returns a generic response to prevent email enumeration,
      // so we always show the same confirmation regardless of whether the
      // email exists.
      toast.success("Reset link sent", { id: toastId });
      setSubmitted(true);
    } catch (err) {
      toast.error("Something went wrong, please try again.", { id: toastId });
    }
  };

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="We'll email you a reset link"
      footer={
        !submitted && (
          <>
            Remembered your password?{" "}
            <Link
              href="/login"
              className="font-semibold text-primary hover:underline"
            >
              Back to login
            </Link>
          </>
        )
      }
    >
      {submitted ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-6 text-center backdrop-blur-sm">
            <div className="mx-auto mb-3 grid size-10 place-items-center rounded-full bg-primary text-primary-foreground">
              <Mail className="size-5" />
            </div>
            <p className="text-sm text-white/75">
              If an account exists for that email, a password reset link is on
              its way. Please check your inbox.
            </p>
          </div>
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to login
          </Link>
        </div>
      ) : (
        <AppForm<TForgotPasswordFormValue>
          schema={forgotPasswordSchema}
          onSubmit={onSubmit}
          className="space-y-4"
        >
          {({ register, formState: { errors, isSubmitting } }) => (
            <>
              <AuthField
                id="email"
                label="Email"
                type="email"
                icon={Mail}
                placeholder="Enter your email"
                error={errors.email?.message}
                {...register("email")}
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
              >
                Send reset link
              </Button>
            </>
          )}
        </AppForm>
      )}
    </AuthLayout>
  );
};

export default ForgotPasswordForm;
