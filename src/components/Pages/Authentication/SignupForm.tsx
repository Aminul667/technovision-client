"use client";

import { AppForm } from "@/components/app-form/app-form";
import { Button } from "@/components/ui/button";
import { SHOW_GOOGLE_SIGN_IN } from "@/constants/auth";
import { authClient } from "@/lib/auth-client";
import { signUpSchema, TSignUpFormValue } from "@/schema";
import { Mail, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import AuthLayout from "./AuthLayout";
import { AuthDivider, AuthField, PasswordField } from "./AuthFields";
import CheckEmailNotice from "./CheckEmailNotice";
import GoogleLogin from "./GoogleLogin";

const SignupForm = () => {
  const router = useRouter();
  // Set once the account is created: the user must verify their email before
  // they can sign in, so we show "check your inbox" instead of the form.
  const [sentTo, setSentTo] = useState<string | null>(null);

  const onSubmit = async (value: TSignUpFormValue) => {
    const toastId = toast.loading("Creating your account");
    try {
      const { error } = await authClient.signUp.email(value);

      if (error) {
        // The email is already registered — often someone who signed up
        // earlier but never clicked the verification link. Logging in sends
        // them a fresh link, so point them there instead of a dead end.
        if (
          error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" ||
          error.status === 422
        ) {
          toast.error("An account with this email already exists.", {
            id: toastId,
            description:
              "Log in instead. If you haven't verified your email yet, we'll send you a new link.",
            duration: 10000,
            action: {
              label: "Log in",
              onClick: () => router.push("/login"),
            },
          });
          return;
        }
        toast.error(error.message, { id: toastId });
        return;
      }

      toast.success("Account created. Please verify your email.", {
        id: toastId,
      });
      setSentTo(value.email);
    } catch (err) {
      toast.error("Something went wrong, please try again.", { id: toastId });
    }
  };

  if (sentTo) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle="One more step to activate your account"
        footer={
          <>
            Verified already?{" "}
            <Link
              href="/login"
              className="font-semibold text-primary hover:underline"
            >
              Login
            </Link>
          </>
        }
      >
        <CheckEmailNotice email={sentTo} />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join us and start shopping in minutes"
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline"
          >
            Login
          </Link>
        </>
      }
    >
      <AppForm<TSignUpFormValue>
        schema={signUpSchema}
        onSubmit={onSubmit}
        className="space-y-4"
      >
        {({ register, formState: { errors, isSubmitting } }) => (
          <>
            <AuthField
              id="name"
              label="Name"
              type="text"
              icon={UserRound}
              placeholder="Enter your name"
              error={errors.name?.message}
              {...register("name")}
            />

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
              placeholder="Create a password"
              error={errors.password?.message}
              {...register("password")}
            />

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
            >
              Sign Up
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

export default SignupForm;