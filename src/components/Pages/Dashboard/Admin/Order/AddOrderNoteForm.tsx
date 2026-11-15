"use client";

import { createOrderNoteForAdmin } from "@/actions/order.action";
import { Button } from "@/components/ui/button";
import { createOrderNoteSchema } from "@/schema";
import { Plus, Send, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const MAX_LENGTH = 2000;

const AddOrderNoteForm = ({ orderId }: { orderId: string }) => {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const reset = () => {
    setBody("");
    setError(null);
    setExpanded(false);
  };

  const handleSubmit = async () => {
    const result = createOrderNoteSchema.safeParse({ body });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid note");
      return;
    }

    setError(null);
    setLoading(true);
    const toastId = toast.loading("Adding note...");
    try {
      const res = await createOrderNoteForAdmin(orderId, result.data);
      if (res?.error) {
        toast.error(res.error.message, { id: toastId });
        if (res.error.errorMessages?.length) {
          setError(res.error.errorMessages[0].message);
        }
      } else {
        toast.success("Note added", { id: toastId });
        reset();
        router.refresh();
      }
    } catch {
      toast.error("Something went wrong!", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  if (!expanded) {
    return (
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-border rounded-lg text-sm text-muted-foreground hover:border-primary hover:bg-primary/5 hover:text-primary transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        Add an internal note
      </button>
    );
  }

  const remaining = MAX_LENGTH - body.length;
  const tooLong = remaining < 0;

  return (
    <div className="border border-border rounded-lg bg-card focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 transition-all">
      <textarea
        value={body}
        onChange={(e) => {
          setBody(e.target.value);
          if (error) setError(null);
        }}
        placeholder="Write an internal note about this order..."
        rows={3}
        autoFocus
        disabled={loading}
        className="w-full px-3 py-2.5 text-sm bg-transparent outline-none resize-y min-h-[80px] rounded-t-lg disabled:opacity-60"
        onKeyDown={(e) => {
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
            e.preventDefault();
            handleSubmit();
          }
          if (e.key === "Escape" && !loading) {
            reset();
          }
        }}
      />
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-t border-border bg-muted/50 rounded-b-lg">
        <div className="text-xs">
          {error ? (
            <span className="text-destructive font-medium">{error}</span>
          ) : (
            <span
              className={`${
                tooLong
                  ? "text-destructive font-medium"
                  : remaining < 100
                    ? "text-warning"
                    : "text-muted-foreground"
              }`}
            >
              {remaining} characters left
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={reset}
            disabled={loading}
            className="cursor-pointer"
          >
            <X className="w-3.5 h-3.5 mr-1" />
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleSubmit}
            disabled={loading || tooLong || body.trim().length === 0}
            className="bg-primary hover:bg-primary/90 text-white cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 mr-1" />
            {loading ? "Saving..." : "Add note"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddOrderNoteForm;