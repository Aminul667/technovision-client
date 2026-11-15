"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { env } from "@/env";
import { TCreateOrderResponse } from "@/types/order.type";
import { TCheckoutFormValue } from "@/schema";
import ShippingForm from "./ShippingForm";
import PaymentForm from "./PaymentForm";
import { MapPin, CreditCard } from "lucide-react";

const stripePromise = loadStripe(env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

type Step = "shipping" | "payment";

type Props = {
  cartTotal: number;
  totalItems: number;
  customerName: string;
  customerEmail: string;
};

const CheckoutPage = ({
  cartTotal,
  totalItems,
  customerName,
  customerEmail,
}: Props) => {
  const [step, setStep] = useState<Step>("shipping");
  const [orderData, setOrderData] = useState<TCreateOrderResponse | null>(null);
  const [checkoutValues, setCheckoutValues] =
    useState<TCheckoutFormValue | null>(null);

  const handleOrderCreated = (
    data: TCreateOrderResponse,
    values: TCheckoutFormValue
  ) => {
    setOrderData(data);
    setCheckoutValues(values);
    setStep("payment");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Step Indicator */}
      <div className="flex items-center gap-3 mb-8">
        <div
          className={`flex items-center gap-2 text-sm font-medium ${
            step === "shipping" ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          <span
            className={`flex items-center justify-center size-7 rounded-full text-xs font-bold ${
              step === "shipping"
                ? "bg-primary text-white"
                : "bg-muted text-muted-foreground"
            }`}
          >
            <MapPin className="size-3.5" />
          </span>
          Shipping
        </div>

        <div className="flex-1 h-px bg-border" />

        <div
          className={`flex items-center gap-2 text-sm font-medium ${
            step === "payment" ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          <span
            className={`flex items-center justify-center size-7 rounded-full text-xs font-bold ${
              step === "payment"
                ? "bg-primary text-white"
                : "bg-muted text-muted-foreground"
            }`}
          >
            <CreditCard className="size-3.5" />
          </span>
          Payment
        </div>
      </div>

      {step === "shipping" && (
        <ShippingForm
          cartTotal={cartTotal}
          totalItems={totalItems}
          onOrderCreated={handleOrderCreated}
        />
      )}

      {step === "payment" && orderData && checkoutValues && (
        <Elements
          stripe={stripePromise}
          options={{
            clientSecret: orderData.clientSecret,
            appearance: { theme: "stripe" },
          }}
        >
          <PaymentForm
            orderId={orderData.orderId}
            orderNumber={orderData.orderNumber}
            total={orderData.total}
            clientSecret={orderData.clientSecret}
            checkoutValues={checkoutValues}
            customerName={customerName}
            customerEmail={customerEmail}
            onBack={() => setStep("shipping")}
          />
        </Elements>
      )}
    </div>
  );
};

export default CheckoutPage;
