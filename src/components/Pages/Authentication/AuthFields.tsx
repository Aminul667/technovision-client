"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Eye, EyeOff, Lock, type LucideIcon } from "lucide-react";
import { useState, type ComponentProps } from "react";

/**
 * These fields render over the dark auth photo (see AuthLayout), so they use a
 * fixed light-on-dark "glass" treatment instead of theme tokens, because theme
 * tokens would flip to dark text and become illegible on the photo.
 */
const inputClass =
  "h-11 rounded-full border-white/20 bg-white/10 text-white placeholder:text-white/50 focus-visible:border-white/50 focus-visible:ring-white/20 dark:bg-white/10";

const iconClass =
  "text-white/50 pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2";

type AuthFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
  icon?: LucideIcon;
};

/**
 * Labeled input with an optional leading icon. `register(...)` (including its
 * `ref`) is spread through to the underlying `Input`; React 19 forwards the
 * ref to the native element for us.
 */
export const AuthField = ({
  id,
  label,
  error,
  icon: Icon,
  className,
  ...props
}: AuthFieldProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-white/90">
        {label}
      </Label>
      <div className="relative">
        {Icon && <Icon className={iconClass} />}
        <Input
          id={id}
          aria-invalid={!!error}
          className={cn(inputClass, Icon && "pl-11", className)}
          {...props}
        />
      </div>
      {error && <p className="text-sm text-destructive/30">{error}</p>}
    </div>
  );
};

type PasswordFieldProps = Omit<AuthFieldProps, "icon" | "type">;

export const PasswordField = ({
  id,
  label,
  error,
  className,
  ...props
}: PasswordFieldProps) => {
  const [show, setShow] = useState(false);

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-white/90">
        {label}
      </Label>
      <div className="relative">
        <Lock className={iconClass} />
        <Input
          id={id}
          type={show ? "text" : "password"}
          aria-invalid={!!error}
          className={cn(inputClass, "pr-11 pl-11", className)}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-white/60 transition-colors hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/25 focus-visible:outline-none"
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error && <p className="text-sm text-destructive/30">{error}</p>}
    </div>
  );
};

/** "or" divider styled for the dark auth surface. */
export const AuthDivider = ({ label = "or" }: { label?: string }) => (
  <div className="flex items-center gap-3">
    <span className="h-px flex-1 bg-white/20" />
    <span className="text-xs text-white/50">{label}</span>
    <span className="h-px flex-1 bg-white/20" />
  </div>
);