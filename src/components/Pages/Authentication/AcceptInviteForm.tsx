"use client";

import { acceptAdminInvitation } from "@/actions/adminInvitation.action";
import { Button } from "@/components/ui/button";
import { TVerifiedInvitation } from "@/types/adminInvitation.type";
import { Mail, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import AuthLayout from "./AuthLayout";
import { AuthField, PasswordField } from "./AuthFields";

const MIN_PASSWORD_LENGTH = 8;

/**
 * Landing page for the admin invitation email (/accept-invite?token=...).
 * The page component verifies the token on the server first, so this form is
 * only shown for a valid, unused, unexpired invitation.
 */
const AcceptInviteForm = ({
  token,
  invitation,
}: {
  token: string;
  invitation: TVerifiedInvitation;
}) => {
  const router = useRouter();
  const [name, setName] = useState(invitation.name ?? "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Name is required";
    if (password.length < MIN_PASSWORD_LENGTH)
      next.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
    if (confirmPassword !== password)
      next.confirmPassword = "Passwords don't match";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const toastId = toast.loading("Creating your admin account...");
    try {
      const res = await acceptAdminInvitation({
        token,
        name: name.trim(),
        password,
      });
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }
      toast.success("Your admin account is ready. Please log in.", {
        id: toastId,
      });
      router.push("/login?redirect=/admin-dashboard");
    } catch {
      toast.error("Something went wrong, please try again.", { id: toastId });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Join as an admin"
      subtitle="Set up your account to accept the invitation"
    >
      <form onSubmit={submit} className="space-y-4">
        <AuthField
          id="email"
          label="Email"
          type="email"
          icon={Mail}
          value={invitation.email}
          readOnly
          disabled
        />

        <AuthField
          id="name"
          label="Name"
          type="text"
          icon={UserRound}
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />

        <PasswordField
          id="password"
          label="Password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />

        <PasswordField
          id="confirmPassword"
          label="Confirm password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
        />

        <Button
          type="submit"
          disabled={submitting}
          className="h-12 w-full rounded-full bg-primary text-base font-semibold text-primary-foreground shadow-lg hover:bg-primary/90"
        >
          Create admin account
        </Button>
      </form>
    </AuthLayout>
  );
};

/** Shown when the link is missing, invalid, used, revoked or expired. */
export const InvalidInvite = ({ message }: { message: string }) => (
  <AuthLayout
    title="Invitation unavailable"
    subtitle="This invitation link can't be used"
    footer={
      <>
        Already set up your account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </>
    }
  >
    <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-6 text-center backdrop-blur-sm">
      <p className="text-sm text-white/80">{message}</p>
    </div>
  </AuthLayout>
);

export default AcceptInviteForm;
