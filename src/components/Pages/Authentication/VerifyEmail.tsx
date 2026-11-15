"use client";

import { AuthField } from "./AuthFields";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import AuthLayout from "./AuthLayout";
import CheckEmailNotice from "./CheckEmailNotice";

type TStatus = "verifying" | "success" | "failed";

/**
 * Landing page for the link in the verification email
 * (/verify-email?token=...). Confirms the token with Better Auth, which also
 * signs the user in (autoSignInAfterVerification), then sends them home.
 */
const VerifyEmail = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [status, setStatus] = useState<TStatus>(
    token ? "verifying" : "failed",
  );
  // React strict mode runs effects twice in dev; only verify once.
  const started = useRef(false);

  useEffect(() => {
    if (!token || started.current) return;
    started.current = true;

    authClient
      .verifyEmail({ query: { token } })
      .then(({ error }) => {
        if (error) {
          setStatus("failed");
          return;
        }
        setStatus("success");
        // Full navigation so the navbar renders with the new session.
        setTimeout(() => window.location.assign("/"), 1500);
      })
      .catch(() => setStatus("failed"));
  }, [token]);

  return (
    <AuthLayout
      title={
        status === "success"
          ? "Email verified"
          : status === "failed"
            ? "Link expired or invalid"
            : "Verifying your email"
      }
      subtitle={
        status === "success"
          ? "Your account is active. Taking you to the shop..."
          : status === "failed"
            ? "Enter your email and we'll send you a new verification link"
            : "Just a moment..."
      }
      footer={
        status === "failed" && (
          <>
            Already verified?{" "}
            <Link
              href="/login"
              className="font-semibold text-primary hover:underline"
            >
              Login
            </Link>
          </>
        )
      }
    >
      {status === "verifying" && (
        <div className="flex justify-center py-6">
          <Loader2 className="size-10 animate-spin text-primary" />
        </div>
      )}

      {status === "success" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-6 text-center backdrop-blur-sm">
            <CheckCircle2 className="mx-auto mb-3 size-10 text-primary" />
            <p className="text-sm text-white/80">
              Thanks for confirming your email address.
            </p>
          </div>
          {/* Full navigation (not <Link>) so the navbar picks up the session. */}
          <Button
            type="button"
            onClick={() => window.location.assign("/")}
            className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
          >
            Continue shopping
          </Button>
        </div>
      )}

      {status === "failed" && <ResendByEmail />}
    </AuthLayout>
  );
};

/** Ask for the email address, send a fresh link, then show the resend panel. */
const ResendByEmail = () => {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  if (sentTo) return <CheckEmailNotice email={sentTo} />;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const address = email.trim();
    if (!address) return;

    setSending(true);
    const toastId = toast.loading("Sending a new link");
    try {
      const { error } = await authClient.sendVerificationEmail({
        email: address,
      });
      if (error) {
        toast.error(error.message ?? "Could not send the email", {
          id: toastId,
        });
        return;
      }
      toast.success("Verification email sent", { id: toastId });
      setSentTo(address);
    } catch {
      toast.error("Something went wrong, please try again.", { id: toastId });
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={send}>
      <AuthField
        id="email"
        label="Email"
        type="email"
        icon={Mail}
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Button
        type="submit"
        disabled={sending}
        className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
      >
        Send new link
      </Button>
    </form>
  );
};

export default VerifyEmail;
