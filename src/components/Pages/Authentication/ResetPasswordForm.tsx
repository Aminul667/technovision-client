"use client";

import { AppForm } from "@/components/app-form/app-form";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { resetPasswordSchema, TResetPasswordFormValue } from "@/schema";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import AuthLayout from "./AuthLayout";
import { PasswordField } from "./AuthFields";

const ResetPasswordForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const onSubmit = async (value: TResetPasswordFormValue) => {
    if (!token) {
      toast.error("Reset token is missing or invalid.");
      return;
    }

    const toastId = toast.loading("Resetting password");
    try {
      const { error } = await authClient.resetPassword({
        newPassword: value.newPassword,
        token,
      });

      if (error) {
        toast.error(error.message, { id: toastId });
        return;
      }

      toast.success("Password reset successfully. Please log in.", {
        id: toastId,
      });
      router.push("/login");
    } catch (err) {
      toast.error("Something went wrong, please try again.", { id: toastId });
    }
  };

  return (
    <AuthLayout
      title="Reset password"
      subtitle="Choose a new password for your account"
      footer={
        token && (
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
      {!token ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-6 text-center backdrop-blur-sm">
            <p className="text-sm text-white/75">
              This password reset link is invalid or has expired. Please request
              a new one.
            </p>
          </div>
          <Button
            asChild
            className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
          >
            <Link href="/forgot-password">Request new link</Link>
          </Button>
        </div>
      ) : (
        <AppForm<TResetPasswordFormValue>
          schema={resetPasswordSchema}
          onSubmit={onSubmit}
          className="space-y-4"
        >
          {({ register, formState: { errors, isSubmitting } }) => (
            <>
              <PasswordField
                id="newPassword"
                label="New password"
                placeholder="Enter your new password"
                error={errors.newPassword?.message}
                {...register("newPassword")}
              />

              <PasswordField
                id="confirmPassword"
                label="Confirm password"
                placeholder="Re-enter your new password"
                error={errors.confirmPassword?.message}
                {...register("confirmPassword")}
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
              >
                Reset password
              </Button>
            </>
          )}
        </AppForm>
      )}
    </AuthLayout>
  );
};

export default ResetPasswordForm;