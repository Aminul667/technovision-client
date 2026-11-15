"use client";

import { useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Loader2, ArrowLeft, LockKeyhole } from "lucide-react";
import { TCheckoutFormValue } from "@/schema";
import { formatGBP, VAT_INCLUDED_LABEL, vatIncludedIn } from "@/lib/vat";

type Props = {
  orderId: string;
  orderNumber: string;
  total: number;
  clientSecret: string;
  checkoutValues: TCheckoutFormValue;
  customerName: string;
  customerEmail: string;
  onBack: () => void;
};

// Stripe rejects "UK", so convert it to ISO 3166-1 alpha-2 "GB".
const toIso = (c: string | undefined) => {
  const v = (c ?? "").trim().toUpperCase();
  if (!v) return "GB";
  if (v === "UK" || v === "UNITED KINGDOM" || v === "GREAT BRITAIN") return "GB";
  return v;
};

const PaymentForm = ({
  orderId,
  orderNumber,
  total,
  clientSecret,
  checkoutValues,
  customerName,
  customerEmail,
  onBack,
}: Props) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage(null);

    // Stripe.js requires elements.submit() before confirmPayment when a
    // clientSecret is passed to confirmPayment (deferred-intent contract).
    const { error: submitError } = await elements.submit();
    if (submitError) {
      setErrorMessage(submitError.message ?? "Please check your card details.");
      setIsProcessing(false);
      return;
    }

    const {
      billingSameAsShipping,
      shippingStreet,
      shippingCity,
      shippingPostalCode,
      shippingCountry,
      billingStreet,
      billingCity,
      billingPostalCode,
      billingCountry,
      contactNumber,
    } = checkoutValues;

    const billingAddress = billingSameAsShipping
      ? {
          line1: shippingStreet,
          city: shippingCity,
          postal_code: shippingPostalCode,
          country: toIso(shippingCountry),
        }
      : {
          line1: billingStreet ?? "",
          city: billingCity ?? "",
          postal_code: billingPostalCode ?? "",
          country: toIso(billingCountry),
        };

    const { error } = await stripe.confirmPayment({
      elements,
      clientSecret,
      confirmParams: {
        return_url: `${window.location.origin}/orders/${orderId}/result?orderNumber=${encodeURIComponent(orderNumber)}`,
        payment_method_data: {
          billing_details: {
            name: customerName,
            email: customerEmail,
            phone: contactNumber || undefined,
            address: billingAddress,
          },
        },
      },
    });

    // confirmPayment only reaches here if there's an immediate error
    // (e.g. card declined or AVS/Radar rejection). Successful payments redirect.
    if (error) {
      setErrorMessage(error.message ?? "Payment failed. Please try again.");
    }

    setIsProcessing(false);
  };

  return (
    <Card className="py-0 overflow-hidden">
      <div className="px-6 py-4 border-b bg-muted/20 flex items-center gap-2">
        <CreditCard className="size-4 text-muted-foreground" />
        <h2 className="text-base font-semibold text-foreground">
          Payment Details
        </h2>
      </div>
      <CardContent className="py-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <PaymentElement />

          {errorMessage && (
            <p className="text-sm text-destructive">{errorMessage}</p>
          )}

          <Separator />

          <div className="flex justify-between text-base font-semibold">
            <span className="text-foreground">Total due</span>
            <span className="text-foreground">{formatGBP(total)}</span>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{VAT_INCLUDED_LABEL}</span>
            <span>{formatGBP(vatIncludedIn(total))}</span>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-primary cursor-pointer"
            disabled={!stripe || !elements || isProcessing}
          >
            {isProcessing ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <LockKeyhole className="size-4" />
            )}
            {isProcessing ? "Processing..." : `Pay ${formatGBP(total)}`}
          </Button>

          <button
            type="button"
            onClick={onBack}
            disabled={isProcessing}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mx-auto cursor-pointer"
          >
            <ArrowLeft className="size-3.5" />
            Back to shipping
          </button>
        </form>
      </CardContent>
    </Card>
  );
};

export default PaymentForm;
