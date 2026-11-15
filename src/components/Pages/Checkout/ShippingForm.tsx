"use client";

import { AppForm } from "@/components/app-form/app-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { checkoutSchema, TCheckoutFormValue } from "@/schema";
import { createOrder } from "@/actions/order.action";
import { TCreateOrderResponse } from "@/types/order.type";
import { Loader2, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useCallback, useRef, useState } from "react";
import { Controller, UseFormReturn, Path } from "react-hook-form";
import { formatGBP, VAT_INCLUDED_LABEL, vatIncludedIn } from "@/lib/vat";

type Props = {
  cartTotal: number;
  totalItems: number;
  onOrderCreated: (data: TCreateOrderResponse, values: TCheckoutFormValue) => void;
};

const ShippingForm = ({ cartTotal, totalItems, onOrderCreated }: Props) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const methodsRef = useRef<UseFormReturn<TCheckoutFormValue> | null>(null);

  const handleMethods = useCallback(
    (methods: UseFormReturn<TCheckoutFormValue>) => {
      methodsRef.current = methods;
    },
    []
  );

  const onSubmit = async (values: TCheckoutFormValue) => {
    setIsSubmitting(true);
    const toastId = toast.loading("Creating order...");

    const res = await createOrder(values);

    if (res.error || !res.data) {
      if (res.error?.errorMessages?.length && methodsRef.current) {
        res.error.errorMessages.forEach((e) => {
          methodsRef.current?.setError(
            e.path as Path<TCheckoutFormValue>,
            { type: "server", message: e.message }
          );
        });
      }
      toast.error(res.error?.message ?? "Failed to create order", {
        id: toastId,
      });
      setIsSubmitting(false);
      return;
    }

    toast.success("Order created! Proceed to payment.", { id: toastId });
    onOrderCreated(res.data, values);
  };

  return (
    <div className="space-y-6">
      <Card className="py-0 overflow-hidden">
        <div className="px-6 py-4 border-b bg-muted/20 flex items-center gap-2">
          <MapPin className="size-4 text-muted-foreground" />
          <h2 className="text-base font-semibold text-foreground">
            Shipping Address
          </h2>
        </div>
        <CardContent className="py-6">
          <AppForm<TCheckoutFormValue>
            schema={checkoutSchema}
            defaultValues={{
              shippingStreet: "",
              shippingCity: "",
              shippingCountry: "United Kingdom",
              shippingPostalCode: "",
              contactNumber: "",
              billingSameAsShipping: false,
              billingStreet: "",
              billingCity: "",
              billingCountry: "United Kingdom",
              billingPostalCode: "",
            }}
            onSubmit={onSubmit}
            onMethods={handleMethods}
            className="space-y-4"
          >
            {({ register, control, watch, formState: { errors } }) => {
              const billingSameAsShipping = watch("billingSameAsShipping");

              return (
                <>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">
                      Street Address
                    </label>
                    <Input
                      {...register("shippingStreet")}
                      placeholder="123 Main Street"
                    />
                    {errors.shippingStreet && (
                      <p className="text-xs text-destructive">
                        {errors.shippingStreet.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">
                        City
                      </label>
                      <Input
                        {...register("shippingCity")}
                        placeholder="London"
                      />
                      {errors.shippingCity && (
                        <p className="text-xs text-destructive">
                          {errors.shippingCity.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">
                        Postal Code
                      </label>
                      <Input
                        {...register("shippingPostalCode")}
                        placeholder="SW1A 1AA"
                      />
                      {errors.shippingPostalCode && (
                        <p className="text-xs text-destructive">
                          {errors.shippingPostalCode.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">
                      Country
                    </label>
                    <Input
                      {...register("shippingCountry")}
                      readOnly
                      aria-readonly="true"
                      className="bg-muted text-muted-foreground cursor-default"
                    />
                    <p className="text-xs text-muted-foreground">
                      We currently deliver to UK addresses only.
                    </p>
                    {errors.shippingCountry && (
                      <p className="text-xs text-destructive">
                        {errors.shippingCountry.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">
                      Contact Number
                    </label>
                    <Input
                      {...register("contactNumber")}
                      placeholder="+447123456789 or 07123456789"
                    />
                    {errors.contactNumber && (
                      <p className="text-xs text-destructive">
                        {errors.contactNumber.message}
                      </p>
                    )}
                  </div>

                  <Separator className="my-2" />

                  <Controller
                    control={control}
                    name="billingSameAsShipping"
                    render={({ field }) => (
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={(checked) =>
                            field.onChange(checked === true)
                          }
                        />
                        <span className="text-sm text-foreground">
                          Billing address is the same as shipping
                        </span>
                      </label>
                    )}
                  />

                  {!billingSameAsShipping && (
                    <div className="space-y-4 pt-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="size-4 text-muted-foreground" />
                        <h3 className="text-sm font-semibold text-foreground">
                          Billing Address
                        </h3>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-foreground">
                          Street Address
                        </label>
                        <Input
                          {...register("billingStreet")}
                          placeholder="123 Main Street"
                        />
                        {errors.billingStreet && (
                          <p className="text-xs text-destructive">
                            {errors.billingStreet.message}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-sm font-medium text-foreground">
                            City
                          </label>
                          <Input
                            {...register("billingCity")}
                            placeholder="London"
                          />
                          {errors.billingCity && (
                            <p className="text-xs text-destructive">
                              {errors.billingCity.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-sm font-medium text-foreground">
                            Postal Code
                          </label>
                          <Input
                            {...register("billingPostalCode")}
                            placeholder="SW1A 1AA"
                          />
                          {errors.billingPostalCode && (
                            <p className="text-xs text-destructive">
                              {errors.billingPostalCode.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-foreground">
                          Country
                        </label>
                        <Input
                          {...register("billingCountry")}
                          placeholder="United Kingdom"
                        />
                        {errors.billingCountry && (
                          <p className="text-xs text-destructive">
                            {errors.billingCountry.message}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <Separator className="my-2" />

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Items ({totalItems})
                    </span>
                    <span className="font-medium text-foreground">
                      £{cartTotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{VAT_INCLUDED_LABEL}</span>
                    <span>{formatGBP(vatIncludedIn(cartTotal))}</span>
                  </div>
                  <div className="flex justify-between text-base font-semibold">
                    <span className="text-foreground">Total</span>
                    <span className="text-foreground">
                      {formatGBP(cartTotal)}
                    </span>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary cursor-pointer"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : null}
                    {isSubmitting ? "Creating Order..." : "Continue to Payment"}
                  </Button>
                </>
              );
            }}
          </AppForm>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShippingForm;
