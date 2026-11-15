"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { MailCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// Matches the server's rate limit on /send-verification-email (3 per 15 min);
// the cooldown just stops people burning through it by double-clicking.
const RESEND_COOLDOWN_SECONDS = 60;

/**
 * "We've emailed you a link" panel with a resend button. Used after sign-up,
 * when an unverified user tries to log in, and when a verification link has
 * expired. Styled for the dark AuthLayout card.
 */
const CheckEmailNotice = ({
  email,
  message,
  startWithCooldown = true,
}: {
  email: string;
  message?: React.ReactNode;
  /** True when an email was just sent (so resend starts locked). */
  startWithCooldown?: boolean;
}) => {
  const [cooldown, setCooldown] = useState(
    startWithCooldown ? RESEND_COOLDOWN_SECONDS : 0,
  );
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const resend = async () => {
    setSending(true);
    const toastId = toast.loading("Sending a new link");
    try {
      const { error } = await authClient.sendVerificationEmail({ email });
      if (error) {
        toast.error(error.message ?? "Could not send the email", {
          id: toastId,
        });
        return;
      }
      toast.success("Verification email sent", { id: toastId });
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch {
      toast.error("Something went wrong, please try again.", { id: toastId });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-6 text-center backdrop-blur-sm">
        <MailCheck className="mx-auto mb-3 size-10 text-primary" />
        <p className="text-sm text-white/80">
          {message ?? (
            <>
              We&apos;ve sent a verification link to{" "}
              <span className="font-semibold text-white">{email}</span>. Click
              the link in the email to activate your account.
            </>
          )}
        </p>
        <p className="mt-3 text-xs text-white/60">
          Can&apos;t find it? Check your spam or junk folder.
        </p>
      </div>

      <Button
        type="button"
        onClick={resend}
        disabled={sending || cooldown > 0}
        className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
      >
        {cooldown > 0 ? `Resend email in ${cooldown}s` : "Resend verification email"}
      </Button>
    </div>
  );
};

export default CheckEmailNotice;
