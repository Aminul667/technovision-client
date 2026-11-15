"use client";

import { updateOrderStatusForAdmin } from "@/actions/order.action";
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
  ORDER_STATUSES,
  TUpdateOrderStatus,
  updateOrderStatusSchema,
} from "@/schema";
import { TOrderStatus } from "@/types/order.type";
import { Pencil, Truck } from "lucide-react";
import { useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import { toast } from "sonner";

const STATUS_DOT: Record<TOrderStatus, string> = {
  PENDING: "bg-warning",
  PAID: "bg-success",
  SHIPPED: "bg-primary",
  COMPLETED: "bg-primary",
  CANCELLED: "bg-destructive",
  REFUNDED: "bg-muted-foreground/60",
};

const STATUS_LABEL: Record<TOrderStatus, string> = {
  PENDING: "Pending",
  PAID: "Paid",
  SHIPPED: "Shipped",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  REFUNDED: "Refunded",
};

type Props = {
  orderId: string;
  currentStatus: TOrderStatus;
  currentTrackingNumber?: string | null;
  currentCarrier?: string | null;
  currentTrackingLink?: string | null;
  currentDeliveryType?: string | null;
  trigger?: ReactNode;
};

const UpdateOrderStatusDialog = ({
  orderId,
  currentStatus,
  currentTrackingNumber,
  currentCarrier,
  currentTrackingLink,
  currentDeliveryType,
  trigger,
}: Props) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<TOrderStatus>(currentStatus);
  const [trackingNumber, setTrackingNumber] = useState(
    currentTrackingNumber ?? "",
  );
  const [carrier, setCarrier] = useState(currentCarrier ?? "");
  const [trackingLink, setTrackingLink] = useState(currentTrackingLink ?? "");
  const [deliveryType, setDeliveryType] = useState(currentDeliveryType ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  // Start from the order's saved values every time the dialog opens.
  const handleOpenChange = (next: boolean) => {
    if (next) {
      setStatus(currentStatus);
      setTrackingNumber(currentTrackingNumber ?? "");
      setCarrier(currentCarrier ?? "");
      setTrackingLink(currentTrackingLink ?? "");
      setDeliveryType(currentDeliveryType ?? "");
      setErrors({});
    }
    setOpen(next);
  };

  const requiresShipping = status === "SHIPPED";
  const isDestructive = status === "CANCELLED" || status === "REFUNDED";
  // The server only accepts real transitions, so an unchanged status can't
  // be saved (tracking is entered as part of the move to Shipped).
  const noChange = status === currentStatus;

  const handleSubmit = async () => {
    const payload: TUpdateOrderStatus = {
      status,
      trackingNumber: trackingNumber || undefined,
      carrier: carrier || undefined,
      trackingLink: trackingLink.trim() || undefined,
      deliveryType: deliveryType.trim() || undefined,
    };

    const result = updateOrderStatusSchema.safeParse(payload);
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
    const toastId = toast.loading("Updating order status...");
    try {
      const res = await updateOrderStatusForAdmin(orderId, result.data);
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
        toast.success("Order status updated", { id: toastId });
        setOpen(false);
        router.refresh();
      }
    } catch {
      toast.error("Something went wrong!", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button className="bg-primary hover:bg-primary/90 text-white cursor-pointer">
            <Pencil className="w-4 h-4 mr-1.5" />
            Update Status
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Update Order Status</DialogTitle>
          <DialogDescription>
            Change the status of this order. Tracking details are required when
            marking the order as shipped.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-foreground mb-1.5 block">
              Status
            </label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as TOrderStatus)}
            >
              <SelectTrigger className="w-full h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ORDER_STATUSES.filter(
                  (s) => s !== "PENDING" && s !== "PAID",
                ).map((s) => (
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

          {requiresShipping && (
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <Truck className="w-4 h-4" />
                <p className="text-xs font-semibold uppercase tracking-wide">
                  Shipping details
                </p>
              </div>

              <div>
                <label
                  htmlFor="carrier"
                  className="text-xs font-semibold text-foreground mb-1 block"
                >
                  Carrier
                </label>
                <input
                  id="carrier"
                  type="text"
                  placeholder="e.g. Royal Mail"
                  value={carrier}
                  onChange={(e) => setCarrier(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                {errors.carrier && (
                  <p className="mt-1 text-xs text-destructive">{errors.carrier}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="trackingNumber"
                  className="text-xs font-semibold text-foreground mb-1 block"
                >
                  Tracking number
                </label>
                <input
                  id="trackingNumber"
                  type="text"
                  placeholder="e.g. AB123456789GB"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-card font-mono focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                {errors.trackingNumber && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.trackingNumber}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="trackingLink"
                  className="text-xs font-semibold text-foreground mb-1 block"
                >
                  Tracking link{" "}
                  <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <input
                  id="trackingLink"
                  type="url"
                  inputMode="url"
                  placeholder="https://track.royalmail.com/AB123456789"
                  value={trackingLink}
                  onChange={(e) => setTrackingLink(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                {errors.trackingLink && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.trackingLink}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="deliveryType"
                  className="text-xs font-semibold text-foreground mb-1 block"
                >
                  Delivery type{" "}
                  <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <input
                  id="deliveryType"
                  type="text"
                  placeholder="e.g. Express"
                  value={deliveryType}
                  onChange={(e) => setDeliveryType(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                {errors.deliveryType && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.deliveryType}
                  </p>
                )}
              </div>
            </div>
          )}

          {isDestructive && (
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-xs text-destructive">
              {status === "REFUNDED" ? (
                <>
                  Marking this order as{" "}
                  <span className="font-semibold">Refunded</span> issues a full
                  refund of the remaining balance and restocks every item. For
                  partial refunds or control over restocking, use{" "}
                  <span className="font-semibold">Issue Refund</span> instead.
                </>
              ) : (
                <>
                  Marking this order as{" "}
                  <span className="font-semibold">{STATUS_LABEL[status]}</span>{" "}
                  may be irreversible depending on backend rules. Make sure this
                  is intended.
                </>
              )}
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

export default UpdateOrderStatusDialog;