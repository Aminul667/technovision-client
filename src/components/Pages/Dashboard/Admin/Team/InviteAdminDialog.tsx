"use client";

import { inviteAdmin } from "@/actions/adminInvitation.action";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

/**
 * "Invite" button + modal asking for the new admin's email (and name).
 *
 * Controlled mode (e.g. opened from the header "Actions" menu): pass `open`
 * and `onOpenChange`; the Invite button isn't rendered.
 */
const InviteAdminDialog = ({
  open: openProp,
  onOpenChange,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
} = {}) => {
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;
  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [sending, setSending] = useState(false);

  const reset = () => {
    setEmail("");
    setName("");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSending(true);
    const toastId = toast.loading("Sending invitation...");
    try {
      const res = await inviteAdmin({
        email: email.trim(),
        name: name.trim() || undefined,
      });
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }
      toast.success(`Invitation sent to ${res.data.email}`, { id: toastId });
      reset();
      setOpen(false);
      router.refresh();
    } catch {
      toast.error("Something went wrong!", { id: toastId });
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) reset();
      }}
    >
      {!isControlled && (
        <DialogTrigger asChild>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <UserPlus className="mr-1 size-4" />
            Invite Admin
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-md">
        <form onSubmit={submit} className="space-y-5">
          <DialogHeader>
            <DialogTitle>Invite an admin</DialogTitle>
            <DialogDescription>
              We&apos;ll email them a link to set up their admin account. The
              link expires after 72 hours. Use an email address that isn&apos;t
              already registered.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="invite-email">Email *</Label>
              <Input
                id="invite-email"
                type="email"
                required
                autoFocus
                placeholder="new.admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="invite-name">Name (optional)</Label>
              <Input
                id="invite-name"
                type="text"
                placeholder="Used in the email greeting"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={sending}
              className="cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={sending}
              className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Send className="mr-1.5 size-4" />
              {sending ? "Sending..." : "Send invitation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default InviteAdminDialog;
