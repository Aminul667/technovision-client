"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadStripe } from "@stripe/stripe-js";
import {
  CheckCircle2,
  Loader2,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { env } from "@/env";

const stripePromise = loadStripe(env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

type Status =
  | "loading"
  | "succeeded"
  | "processing"
  | "requires_payment_method"
  | "requires_action"
  | "error";

type Props = {
  orderId: string;
  /** Customer-facing number, passed through the Stripe return URL. */
  orderNumber: string | null;
  paymentIntentClientSecret: string | null;
};

const STATUS_COPY: Record<
  Exclude<Status, "loading">,
  { title: string; message: string }
> = {
  succeeded: {
    title: "Payment Successful",
    message:
      "Thank you for your purchase. We'll send you a confirmation email shortly.",
  },
  processing: {
    title: "Payment Processing",
    message:
      "Your payment is being processed. We'll update your order as soon as it clears.",
  },
  requires_payment_method: {
    title: "Payment Failed",
    message:
      "Your payment was not successful. Please try again with a different payment method.",
  },
  requires_action: {
    title: "Action Required",
    message:
      "Additional authentication is required to complete this payment.",
  },
  error: {
    title: "Something Went Wrong",
    message:
      "We couldn't determine the status of your payment. Please contact support if you were charged.",
  },
};

const OrderResultPage = ({
  orderId,
  orderNumber,
  paymentIntentClientSecret,
}: Props) => {
  const [status, setStatus] = useState<Status>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const check = async () => {
      if (!paymentIntentClientSecret) {
        setStatus("error");
        return;
      }

      const stripe = await stripePromise;
      if (!stripe) {
        setStatus("error");
        return;
      }

      const { paymentIntent, error } = await stripe.retrievePaymentIntent(
        paymentIntentClientSecret
      );

      if (cancelled) return;

      if (error || !paymentIntent) {
        setErrorMessage(error?.message ?? null);
        setStatus("error");
        return;
      }

      switch (paymentIntent.status) {
        case "succeeded":
          setStatus("succeeded");
          break;
        case "processing":
          setStatus("processing");
          break;
        case "requires_payment_method":
          setStatus("requires_payment_method");
          break;
        case "requires_action":
        case "requires_confirmation":
          setStatus("requires_action");
          break;
        default:
          setStatus("error");
      }
    };

    check();
    return () => {
      cancelled = true;
    };
  }, [paymentIntentClientSecret]);

  if (status === "loading") {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <Card className="py-0 overflow-hidden">
          <CardContent className="py-10 flex flex-col items-center gap-4">
            <Loader2 className="size-10 text-muted-foreground animate-spin" />
            <p className="text-sm text-muted-foreground">
              Confirming your payment...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const copy = STATUS_COPY[status];
  const isSuccess = status === "succeeded";
  const isPending = status === "processing";
  const isFailed =
    status === "requires_payment_method" ||
    status === "requires_action" ||
    status === "error";

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <Card className="py-0 overflow-hidden">
        <CardContent className="py-10 flex flex-col items-center gap-4">
          <div
            className={`flex items-center justify-center size-16 rounded-full ${
              isSuccess
                ? "bg-success/10"
                : isPending
                ? "bg-primary/10"
                : "bg-destructive/10"
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className="size-8 text-success" />
            ) : isPending ? (
              <Loader2 className="size-8 text-primary animate-spin" />
            ) : status === "requires_action" ? (
              <AlertCircle className="size-8 text-destructive" />
            ) : (
              <XCircle className="size-8 text-destructive" />
            )}
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-semibold text-foreground">
              {copy.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {errorMessage ?? copy.message}
            </p>
          </div>

          {orderId && (
            <div className="w-full rounded-lg bg-muted/40 px-4 py-3 text-sm">
              <span className="text-muted-foreground">
                {orderNumber ? "Order number: " : "Order ID: "}
              </span>
              <span className="font-mono font-medium text-foreground">
                {orderNumber ?? orderId}
              </span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
            {isFailed ? (
              <>
                <Button
                  asChild
                  className="flex-1 bg-primary cursor-pointer"
                >
                  <Link href="/checkout">Try Again</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex-1 cursor-pointer"
                >
                  <Link href="/cart">Back to Cart</Link>
                </Button>
              </>
            ) : (
              <>
                <Button
                  asChild
                  className="flex-1 bg-primary cursor-pointer"
                >
                  <Link href="/products">Continue Shopping</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex-1 cursor-pointer"
                >
                  <Link href="/dashboard/orders">View Orders</Link>
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderResultPage;
