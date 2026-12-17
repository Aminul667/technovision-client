"use client";

import { AppForm } from "@/components/app-form/app-form";
import { Button } from "@/components/ui/button";
import { SHOW_GOOGLE_SIGN_IN } from "@/constants/auth";
import { authClient } from "@/lib/auth-client";
import { loginSchema, TLoginFormValue } from "@/schema";
import { Mail } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import AuthLayout from "./AuthLayout";
import { AuthDivider, AuthField, PasswordField } from "./AuthFields";
import CheckEmailNotice from "./CheckEmailNotice";
import GoogleLogin from "./GoogleLogin";

const LoginForm = () => {
  const searchParams = useSearchParams();
  // Set when the password was right but the email isn't verified yet. The
  // server has already emailed a fresh link (emailVerification.sendOnSignIn).
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);

  const onSubmit = async (value: TLoginFormValue) => {
    const toastId = toast.loading("Logging in");
    const { email, password } = value;
    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
      });

      if (error) {
        if (error.code === "EMAIL_NOT_VERIFIED") {
          toast.error("Please verify your email to continue.", {
            id: toastId,
          });
          setUnverifiedEmail(email);
          return;
        }
        toast.error(error.message, { id: toastId });
        return;
      }

      toast.success("User Logged in Successfully", { id: toastId });

      // Return the user to where they were (e.g. the product they tried to
      // wishlist). A full navigation renders the destination with the fresh
      // session (navbar included) in a single server round trip; push +
      // refresh would fetch the whole route tree twice.
      const redirect = searchParams.get("redirect");
      const isSafe =
        redirect && redirect.startsWith("/") && !redirect.startsWith("//");
      window.location.assign(isSafe ? redirect : "/");
    } catch (err) {
      toast.error("Something went wrong, please try again.", { id: toastId });
    }
  };

  if (unverifiedEmail) {
    return (
      <AuthLayout
        title="Verify your email"
        subtitle="Your account isn't activated yet"
        footer={
          <button
            type="button"
            onClick={() => setUnverifiedEmail(null)}
            className="font-semibold text-primary hover:underline"
          >
            Back to login
          </button>
        }
      >
        <CheckEmailNotice
          email={unverifiedEmail}
          message={
            <>
              We&apos;ve sent a new verification link to{" "}
              <span className="font-semibold text-white">
                {unverifiedEmail}
              </span>
              . Click the link in the email to activate your account. You&apos;ll
              be signed in automatically.
            </>
          }
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Please sign in to continue"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-semibold text-primary hover:underline"
          >
            Sign up
          </Link>
        </>
      }
    >
      <AppForm<TLoginFormValue>
        schema={loginSchema}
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

            <PasswordField
              id="password"
              label="Password"
              placeholder="Enter your password"
              error={errors.password?.message}
              {...register("password")}
            />

            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-white/80 hover:text-white hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
            >
              Login
            </Button>

            {SHOW_GOOGLE_SIGN_IN && (
              <>
                <AuthDivider />

                <GoogleLogin />
              </>
            )}
          </>
        )}
      </AppForm>
    </AuthLayout>
  );
};

export default LoginForm;