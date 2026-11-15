"use client";

import { issueRefundForAdmin } from "@/actions/order.action";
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
import { issueRefundSchema, TIssueRefund } from "@/schema";
import { PackagePlus, PoundSterling, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import { toast } from "sonner";

const MAX_REASON_LENGTH = 1000;

export type TRefundableItem = {
  id: string;
  productName: string;
  sku: string;
  quantity: number;
};

type Props = {
  orderId: string;
  orderTotal: number;
  refundedAmount: number;
  items: TRefundableItem[];
  trigger?: ReactNode;
};

const IssueRefundDialog = ({
  orderId,
  orderTotal,
  refundedAmount,
  items,
  trigger,
}: Props) => {
  const router = useRouter();
  const remaining = Math.max(0, orderTotal - refundedAmount);

  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState(remaining.toFixed(2));
  const [reason, setReason] = useState("");
  const [restockQty, setRestockQty] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) {
      setAmount(remaining.toFixed(2));
      setReason("");
      setRestockQty({});
      setErrors({});
    }
  };

  const setItemQty = (itemId: string, max: number, raw: string) => {
    const parsed = Number.parseInt(raw, 10);
    const qty = Number.isNaN(parsed) ? 0 : Math.min(Math.max(parsed, 0), max);
    setRestockQty((prev) => ({ ...prev, [itemId]: qty }));
  };

  const handleSubmit = async () => {
    const parsedAmount = Number.parseFloat(amount);
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrors({ amount: "Enter a refund amount greater than 0" });
      return;
    }
    if (parsedAmount > remaining) {
      setErrors({
        amount: `Amount cannot exceed the remaining balance of £${remaining.toFixed(2)}`,
      });
      return;
    }

    const restock = Object.entries(restockQty)
      .filter(([, qty]) => qty > 0)
      .map(([orderItemId, quantity]) => ({ orderItemId, quantity }));

    const payload: TIssueRefund = {
      amount: parsedAmount,
      reason: reason.trim() || undefined,
      restock: restock.length > 0 ? restock : undefined,
    };

    const result = issueRefundSchema.safeParse(payload);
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
    const toastId = toast.loading("Issuing refund...");
    try {
      const res = await issueRefundForAdmin(orderId, result.data);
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
        const data = res?.data;
        toast.success(
          data?.fullyRefunded
            ? "Order fully refunded"
            : `Refund issued. £${(data?.remainingAmount ?? 0).toFixed(2)} still refundable`,
          { id: toastId },
        );
        setOpen(false);
        router.refresh();
      }
    } catch {
      toast.error("Something went wrong!", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const reasonRemaining = MAX_REASON_LENGTH - reason.length;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button
            variant="outline"
            className="border-destructive/20 text-destructive hover:bg-destructive/5 hover:text-destructive cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 mr-1.5" />
            Issue Refund
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto overflow-x-hidden">
        <DialogHeader>
          <DialogTitle>Issue Refund</DialogTitle>
          <DialogDescription>
            Refund part or all of this order. Choose which items to return to
            stock; quantities left at 0 are not restocked.
          </DialogDescription>
        </DialogHeader>

        <div className="min-w-0 space-y-4">
          {/* Remaining balance */}
          <div className="rounded-lg border border-border bg-muted/50 px-4 py-3 flex items-center justify-between gap-3 text-sm">
            <span className="text-muted-foreground">Remaining refundable</span>
            <span className="font-bold text-foreground shrink-0">
              £{remaining.toFixed(2)}
            </span>
          </div>

          {/* Amount */}
          <div>
            <label
              htmlFor="refund-amount"
              className="text-xs font-semibold text-foreground mb-1.5 block"
            >
              Refund amount
            </label>
            <div className="relative">
              <PoundSterling className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                id="refund-amount"
                type="number"
                inputMode="decimal"
                min={0.01}
                max={remaining}
                step={0.01}
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (errors.amount) setErrors({});
                }}
                disabled={loading}
                className="w-full pl-9 pr-3 py-2 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60"
              />
            </div>
            {errors.amount && (
              <p className="mt-1 text-xs text-destructive">{errors.amount}</p>
            )}
          </div>

          {/* Reason */}
          <div>
            <label
              htmlFor="refund-reason"
              className="text-xs font-semibold text-foreground mb-1.5 block"
            >
              Reason{" "}
              <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id="refund-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Item arrived damaged"
              rows={3}
              maxLength={MAX_REASON_LENGTH}
              disabled={loading}
              className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-card resize-y focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60"
            />
            <p
              className={`mt-1 text-xs ${
                reasonRemaining < 100 ? "text-warning" : "text-muted-foreground"
              }`}
            >
              {reasonRemaining} characters left
            </p>
            {errors.reason && (
              <p className="mt-1 text-xs text-destructive">{errors.reason}</p>
            )}
          </div>

          {/* Restock */}
          <div className="rounded-lg border border-success/20 bg-success/5 p-3 space-y-3">
            <div className="flex items-center gap-2 text-success">
              <PackagePlus className="w-4 h-4" />
              <p className="text-xs font-semibold uppercase tracking-wide">
                Return items to stock
              </p>
            </div>
            <ul className="space-y-2">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-md bg-card border border-border px-3 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground line-clamp-2 wrap-break-word">
                      {item.productName}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono truncate">
                      {item.sku}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <label
                      htmlFor={`restock-${item.id}`}
                      className="sr-only"
                    >{`Restock quantity for ${item.productName}`}</label>
                    <input
                      id={`restock-${item.id}`}
                      type="number"
                      min={0}
                      max={item.quantity}
                      step={1}
                      value={restockQty[item.id] ?? 0}
                      onChange={(e) =>
                        setItemQty(item.id, item.quantity, e.target.value)
                      }
                      disabled={loading}
                      className="w-14 px-2 py-1.5 border border-border rounded-lg text-sm text-center bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60"
                    />
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      of {item.quantity}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            {errors.restock && (
              <p className="text-xs text-destructive">{errors.restock}</p>
            )}
          </div>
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
            disabled={loading || remaining <= 0}
            className="bg-destructive hover:bg-destructive/90 text-white cursor-pointer"
          >
            {loading ? "Refunding..." : "Issue refund"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default IssueRefundDialog;
