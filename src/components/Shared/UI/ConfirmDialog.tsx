"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ReactNode, useState } from "react";
import { toast } from "sonner";

type ConfirmDialogProps = {
  /** Uncontrolled mode: provide a trigger element to open the dialog */
  trigger?: ReactNode;
  /** Controlled mode: manage open state externally (e.g. from a dropdown menu) */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  confirmClassName?: string;
  onConfirm: () => Promise<{ error?: { message: string } | null }>;
};

const ConfirmDialog = ({
  trigger,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
  title,
  description,
  confirmLabel = "Confirm",
  confirmClassName = "bg-destructive hover:bg-destructive/90 text-white",
  onConfirm,
}: ConfirmDialogProps) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled
    ? (setControlledOpen ?? (() => {}))
    : setInternalOpen;

  const handleConfirm = async () => {
    setLoading(true);
    const toastId = toast.loading(`${confirmLabel}ing...`);
    try {
      const res = await onConfirm();
      if (res?.error) {
        toast.error(res.error.message, { id: toastId });
      } else {
        toast.success("Done!", { id: toastId });
        setOpen(false);
      }
    } catch {
      toast.error("Something went wrong!", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {trigger && (
        <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      )}
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex gap-3 justify-end">
          <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              handleConfirm();
            }}
            disabled={loading}
            className={confirmClassName}
          >
            {loading ? "Please wait..." : confirmLabel}
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmDialog;