"use client";

import { updateOrderDetailsForAdmin } from "@/actions/order.action";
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
import { Textarea } from "@/components/ui/textarea";
import { orderDetailsSchema } from "@/schema";
import { TOrderSerial } from "@/types/order.type";
import { ClipboardList, Eye, Hash, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const MAX_SERIALS = 30;

type SerialRow = TOrderSerial & { id: string };

let rowSeq = 0;
const newRow = (key = "", value = ""): SerialRow => ({
  id: `serial-${++rowSeq}`,
  key,
  value,
});

const toRows = (serials?: TOrderSerial[] | null): SerialRow[] =>
  serials?.length ? serials.map((s) => newRow(s.key, s.value)) : [newRow()];

// Rows left completely blank are ignored; half-filled rows are validated.
const cleanSerials = (rows: SerialRow[]): TOrderSerial[] =>
  rows
    .map((r) => ({ key: r.key.trim(), value: r.value.trim() }))
    .filter((r) => r.key || r.value);

const inputClass =
  "w-full px-3 py-2 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";

type Props = {
  orderId: string;
  currentNote: string | null;
  currentSerials: TOrderSerial[] | null;
};

/**
 * "Note & Serial" button + modal. Opens pre-filled with what's saved, so the
 * same form adds and edits; saving PATCHes both fields (blank = cleared).
 */
const OrderDetailsDialog = ({ orderId, currentNote, currentSerials }: Props) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(currentNote ?? "");
  const [rows, setRows] = useState<SerialRow[]>(() => toRows(currentSerials));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const hasSaved = !!currentNote || !!currentSerials?.length;

  // Start from the saved values every time the dialog opens.
  const handleOpenChange = (next: boolean) => {
    if (next) {
      setNote(currentNote ?? "");
      setRows(toRows(currentSerials));
      setErrors({});
    }
    setOpen(next);
  };

  const cleaned = cleanSerials(rows);
  const noChange =
    note.trim() === (currentNote ?? "") &&
    JSON.stringify(cleaned) === JSON.stringify(currentSerials ?? []);

  const updateRow = (id: string, field: "key" | "value", v: string) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [field]: v } : r)));
  const addRow = () => setRows((rs) => [...rs, newRow()]);
  const removeRow = (id: string) =>
    setRows((rs) => {
      const next = rs.filter((r) => r.id !== id);
      return next.length ? next : [newRow()];
    });

  // Errors are keyed by position in the cleaned list ("serials.1.key");
  // map them back to the row they came from.
  const filledIds = rows
    .filter((r) => r.key.trim() || r.value.trim())
    .map((r) => r.id);
  const rowError = (id: string, field: "key" | "value") => {
    const i = filledIds.indexOf(id);
    return i === -1 ? undefined : errors[`serials.${i}.${field}`];
  };

  const handleSubmit = async () => {
    const parsed = orderDetailsSchema.safeParse({
      customerNote: note.trim() || null,
      serials: cleaned.length ? cleaned : null,
    });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const path = issue.path.join(".");
        if (!fieldErrors[path]) fieldErrors[path] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    const toastId = toast.loading("Saving...");
    try {
      const res = await updateOrderDetailsForAdmin(orderId, parsed.data);
      if (res?.error) {
        toast.error(res.error.message, { id: toastId });
        if (res.error.errorMessages) {
          const apiErrors: Record<string, string> = {};
          res.error.errorMessages.forEach((e) => {
            if (!apiErrors[e.path]) apiErrors[e.path] = e.message;
          });
          setErrors(apiErrors);
        }
      } else {
        toast.success("Note & serial saved", { id: toastId });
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
        <Button variant="outline" className="cursor-pointer">
          <ClipboardList className="w-4 h-4 mr-1.5" />
          {hasSaved ? "Edit Note & Serial" : "Add Note & Serial"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Note &amp; Serial</DialogTitle>
          <DialogDescription>
            Both are optional and shown to the customer on their order page.
            Clear a field to remove it.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          {/* Note to customer */}
          <div>
            <label
              htmlFor="customerNote"
              className="text-xs font-semibold text-foreground mb-1.5 block"
            >
              Note to customer
            </label>
            <Textarea
              id="customerNote"
              rows={4}
              maxLength={2000}
              placeholder="e.g. Your device has been fully tested and comes with a 12-month warranty."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              aria-invalid={!!errors.customerNote}
              className="resize-y text-sm"
            />
            <div className="mt-1 flex items-start justify-between gap-3">
              <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Eye className="w-3 h-3 shrink-0" />
                Visible to the customer. No email is sent.
              </p>
              <span className="text-[11px] text-muted-foreground tabular-nums shrink-0">
                {note.length}/2000
              </span>
            </div>
            {errors.customerNote && (
              <p className="mt-1 text-xs text-destructive">{errors.customerNote}</p>
            )}
          </div>

          {/* Serials */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5 text-muted-foreground" />
                Serial
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addRow}
                disabled={rows.length >= MAX_SERIALS}
                className="h-7 px-2 text-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add field
              </Button>
            </div>

            <ul className="space-y-2">
              {rows.map((row, idx) => {
                const keyErr = rowError(row.id, "key");
                const valueErr = rowError(row.id, "value");
                return (
                  <li key={row.id}>
                    <div className="flex items-start gap-2">
                      <input
                        type="text"
                        aria-label={`Serial label ${idx + 1}`}
                        placeholder={idx === 0 ? "e.g. Item" : "e.g. IMEI"}
                        value={row.key}
                        onChange={(e) => updateRow(row.id, "key", e.target.value)}
                        aria-invalid={!!keyErr}
                        className={`${inputClass} w-2/5! shrink-0 ${keyErr ? "border-destructive" : ""}`}
                      />
                      <input
                        type="text"
                        aria-label={`Serial value ${idx + 1}`}
                        placeholder={
                          idx === 0 ? "e.g. C02XG0FDH7JY" : "e.g. 356938035643809"
                        }
                        value={row.value}
                        onChange={(e) => updateRow(row.id, "value", e.target.value)}
                        aria-invalid={!!valueErr}
                        className={`${inputClass} min-w-0 flex-1 font-mono ${valueErr ? "border-destructive" : ""}`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeRow(row.id)}
                        aria-label={`Remove serial ${idx + 1}`}
                        className="size-9 shrink-0 text-muted-foreground hover:text-destructive cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    {(keyErr || valueErr) && (
                      <p className="mt-1 text-xs text-destructive">
                        {keyErr ?? valueErr}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
            {errors.serials && (
              <p className="text-xs text-destructive">{errors.serials}</p>
            )}
            <p className="text-[11px] text-muted-foreground">
              Also printed on the invoice.
            </p>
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
            disabled={loading || noChange}
            className="bg-primary hover:bg-primary/90 text-white cursor-pointer"
          >
            {loading ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default OrderDetailsDialog;
