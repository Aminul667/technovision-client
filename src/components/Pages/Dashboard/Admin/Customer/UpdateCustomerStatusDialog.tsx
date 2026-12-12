"use client";

import { updateCustomerStatusForAdmin } from "@/actions/user.action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TUpdateUserStatus,
  USER_STATUSES,
  updateUserStatusSchema,
} from "@/schema";
import { TUserStatus } from "@/types/user.type";
import { Pencil, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import { toast } from "sonner";

const STATUS_DOT: Record<TUserStatus, string> = {
  ACTIVE: "bg-success",
  SUSPENDED: "bg-warning",
  BANNED: "bg-destructive",
};

const STATUS_LABEL: Record<TUserStatus, string> = {
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
  BANNED: "Banned",
};

type Props = {
  userId: string;
  currentStatus: TUserStatus;
  customerName?: string;
  trigger?: ReactNode;
  /**
   * Controlled mode (e.g. opened from a "⋮" menu item): pass `open` and
   * `onOpenChange`; no trigger is rendered. Omit both for the usual
   * trigger-button behaviour.
   */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const UpdateCustomerStatusDialog = ({
  userId,
  currentStatus,
  customerName,
  trigger,
  open: openProp,
  onOpenChange,
}: Props) => {
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;
  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };
  const [status, setStatus] = useState<TUserStatus>(currentStatus);
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  // Start from a clean form each time the dialog opens, or when the
  // customer's current status changes while it is open.
  const resetKey = `${open}:${currentStatus}`;
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    if (open) {
      setStatus(currentStatus);
      setReason("");
      setErrors({});
    }
  }

  const requiresReason = status === "SUSPENDED" || status === "BANNED";
  const isDestructive = status === "BANNED";
  const noChange = status === currentStatus && reason.trim() === "";

  const handleSubmit = async () => {
    const payload: TUpdateUserStatus = {
      status,
      reason: reason.trim() ? reason.trim() : undefined,
    };

    const result = updateUserStatusSchema.safeParse(payload);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const path = issue.path.join(".");
        if (!fieldErrors[path]) fieldErrors[path] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    const toastId = toast.loading("Updating customer status...");
    try {
      const res = await updateCustomerStatusForAdmin(userId, result.data);
      if (res?.error) {
        toast.error(res.error.message, { id: toastId });
        if (res.error.errorMessages) {
          const apiFieldErrors: Record<string, string> = {};
          res.error.errorMessages.forEach((e) => {
            if (!apiFieldErrors[e.path]) apiFieldErrors[e.path] = e.message;
          });
          setErrors(apiFieldErrors);
        }
      } else {
        toast.success("Customer status updated", { id: toastId });
        setOpen(false);
        // Pull the revalidated data into the page so the new status shows
        // without a manual reload.
        router.refresh();
      }
    } catch {
      toast.error("Something went wrong!", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {!isControlled && (
        <DialogTrigger asChild>
          {trigger ?? (
            <Button className="bg-primary hover:bg-primary/90 text-white cursor-pointer">
              <Pencil className="w-4 h-4 mr-1.5" />
              Update Status
            </Button>
          )}
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Customer Status</DialogTitle>
          <DialogDescription>
            {customerName ? (
              <>
                Change account status for{" "}
                <span className="font-semibold text-foreground">
                  {customerName}
                </span>
                . Provide a reason when suspending or banning so the team has
                context later.
              </>
            ) : (
              "Change the customer's account status. Provide a reason when suspending or banning so the team has context later."
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-foreground mb-1.5 block">
              Status
            </label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as TUserStatus)}
            >
              <SelectTrigger className="w-full h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {USER_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[s]}`}
                      />
                      {STATUS_LABEL[s]}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.status && (
              <p className="mt-1 text-xs text-destructive">{errors.status}</p>
            )}
          </div>

          {requiresReason && (
            <div
              className={`rounded-lg border p-3 space-y-3 ${
                isDestructive
                  ? "border-destructive/20 bg-destructive/5"
                  : "border-warning/20 bg-warning/5"
              }`}
            >
              <div
                className={`flex items-center gap-2 ${
                  isDestructive ? "text-destructive" : "text-warning"
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <p className="text-xs font-semibold uppercase tracking-wide">
                  {isDestructive ? "Ban reason" : "Suspension reason"}
                </p>
              </div>

              <div>
                <label
                  htmlFor="reason"
                  className="text-xs font-semibold text-foreground mb-1 block"
                >
                  Reason{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional, max 500 chars)
                  </span>
                </label>
                <textarea
                  id="reason"
                  rows={3}
                  maxLength={500}
                  placeholder={
                    isDestructive
                      ? "e.g. Repeated chargeback fraud"
                      : "e.g. Pending account review"
                  }
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                />
                <div className="mt-1 flex items-center justify-between">
                  {errors.reason ? (
                    <p className="text-xs text-destructive">{errors.reason}</p>
                  ) : (
                    <span />
                  )}
                  <p className="text-xs text-muted-foreground">{reason.length}/500</p>
                </div>
              </div>
            </div>
          )}

          {isDestructive && (
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-xs text-destructive">
              Banning prevents the customer from signing in and from placing
              new orders. Make sure this is intended.
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            disabled={loading}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={loading || noChange}
            className={`text-white cursor-pointer ${
              isDestructive
                ? "bg-destructive hover:bg-destructive/90"
                : "bg-primary hover:bg-primary/90"
            }`}
          >
            {loading ? "Saving..." : "Save changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateCustomerStatusDialog;