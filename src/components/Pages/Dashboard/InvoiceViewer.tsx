"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Printer,
  RotateCcw,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  orderId: string;
  /** Customer-facing order number, e.g. TV261111N21. */
  orderNumber: string;
  /** "admin" uses the admin endpoint (any order); "user" only their own. */
  scope: "admin" | "user";
  className?: string;
};

type State =
  | { status: "idle" | "loading" }
  | { status: "ready"; url: string; fileName: string }
  | { status: "error"; message: string };

const fileNameFrom = (disposition: string | null, fallback: string) =>
  disposition?.match(/filename="?([^";]+)"?/)?.[1] ?? fallback;

/**
 * "View Invoice" button that opens the invoice PDF in a modal, with download,
 * print and open-in-new-tab actions. On small screens (where mobile browsers
 * only show the first page of an embedded PDF) it offers a full-screen open
 * instead of the inline viewer.
 */
const InvoiceViewer = ({ orderId, orderNumber, scope, className }: Props) => {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>({ status: "idle" });
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const base = `/api/invoice/${orderId}${scope === "admin" ? "?scope=admin" : ""}`;
  const withParam = (key: string) =>
    `${base}${base.includes("?") ? "&" : "?"}${key}=1`;

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      const res = await fetch(base, { cache: "no-store" });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Could not load the invoice.");
      }
      const blob = await res.blob();
      setState({
        status: "ready",
        url: URL.createObjectURL(blob),
        fileName: fileNameFrom(
          res.headers.get("Content-Disposition"),
          `invoice-${orderNumber}.pdf`,
        ),
      });
    } catch (err) {
      setState({
        status: "error",
        message: err instanceof Error ? err.message : "Could not load the invoice.",
      });
    }
  }, [base, orderNumber]);

  // Release each blob URL once it's replaced or the viewer unmounts.
  useEffect(() => {
    return () => {
      if (state.status === "ready") URL.revokeObjectURL(state.url);
    };
  }, [state]);

  // Fetch when opened; reset when closed.
  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) void load();
    else setState({ status: "idle" });
  };

  const print = () => {
    const frame = iframeRef.current?.contentWindow;
    if (frame) {
      frame.focus();
      frame.print();
    } else if (state.status === "ready") {
      window.open(state.url, "_blank", "noopener");
    }
  };

  const ready = state.status === "ready";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className={cn("shrink-0 print:hidden", className)}>
          <FileText />
          View Invoice
        </Button>
      </DialogTrigger>

      <DialogContent className="flex h-[90dvh] max-w-[calc(100%-1rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-4xl">
        <DialogHeader className="flex-row flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 pr-12 text-left">
          <div className="min-w-0">
            <DialogTitle>Invoice</DialogTitle>
            <DialogDescription>
              {ready ? `${state.fileName.replace(/\.pdf$/, "")} · ` : ""}Order{" "}
              {orderNumber}
            </DialogDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" asChild disabled={!ready}>
              <a
                href={withParam("download")}
                download={ready ? state.fileName : undefined}
                aria-disabled={!ready}
                className={cn(!ready && "pointer-events-none opacity-50")}
              >
                <Download />
                Download
              </a>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={print}
              disabled={!ready}
              className="hidden sm:inline-flex"
            >
              <Printer />
              Print
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href={base} target="_blank" rel="noopener noreferrer">
                <ExternalLink />
                <span className="hidden sm:inline">Open in new tab</span>
                <span className="sm:hidden">Open</span>
              </a>
            </Button>
          </div>
        </DialogHeader>

        <div className="relative flex-1 bg-muted">
          {(state.status === "loading" || state.status === "idle") && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="size-6 animate-spin text-primary motion-reduce:animate-none" />
              <p className="text-sm">Preparing your invoice…</p>
            </div>
          )}

          {state.status === "error" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
              <AlertCircle className="size-8 text-destructive" />
              <div>
                <p className="font-semibold text-foreground">
                  Couldn&apos;t load the invoice
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{state.message}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => void load()}>
                <RotateCcw />
                Try again
              </Button>
            </div>
          )}

          {ready && (
            <>
              {/* Desktop/tablet: inline viewer (all pages, scrollable) */}
              <iframe
                ref={iframeRef}
                src={state.url}
                title={`Invoice for order ${orderNumber}`}
                className="hidden size-full border-0 sm:block"
              />
              {/* Phones: embedded PDFs only show page 1 — open it full-screen */}
              <div className="flex size-full flex-col items-center justify-center gap-4 px-6 text-center sm:hidden">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                  <FileText className="size-7 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{state.fileName}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Your invoice is ready. Open it to view all pages.
                  </p>
                </div>
                <Button asChild>
                  <a href={state.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink />
                    Open invoice
                  </a>
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InvoiceViewer;
