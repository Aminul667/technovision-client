"use client";

import { assignOffer, getOffers } from "@/actions/offer.action";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppSelectItem from "@/components/app-form/fields/app-select-item";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  assignOfferFormSchema,
  TAssignOfferForm,
} from "@/schema/offer.schema";
import { TOfferProps } from "@/types/offer.type";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type AssignOfferDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  variantId: string;
  variantModel: string;
};

const AssignOfferDialog = ({
  open,
  onOpenChange,
  variantId,
  variantModel,
}: AssignOfferDialogProps) => {
  const [offers, setOffers] = useState<TOfferProps[]>([]);
  const [loadingOffers, setLoadingOffers] = useState(open);

  // Show the spinner from the first frame after opening.
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setLoadingOffers(true);
  }

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    getOffers()
      .then((res) => {
        if (!cancelled && !res.error) {
          setOffers(res.data.data);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingOffers(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  const onSubmit = async (data: TAssignOfferForm) => {
    const toastId = toast.loading("Assigning offer...");
    try {
      const payload = {
        variantIds: [variantId],
        startsAt: new Date(data.startsAt).toISOString(),
        ...(data.endsAt
          ? { endsAt: new Date(data.endsAt).toISOString() }
          : {}),
      };

      const res = await assignOffer(data.offerId, payload);

      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }

      toast.success("Offer assigned successfully", { id: toastId });
      onOpenChange(false);
    } catch {
      toast.error("Something went wrong", { id: toastId });
    }
  };

  const offerOptions = offers.map((offer) => ({
    label: `${offer.name} (${offer.type === "PERCENTAGE" ? `${offer.value}%` : `£${offer.value.toFixed(2)}`})`,
    value: offer.id,
  }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Offer</DialogTitle>
          <DialogDescription>
            Assign an offer to{" "}
            <span className="font-medium">{variantModel}</span>
          </DialogDescription>
        </DialogHeader>

        {loadingOffers ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <AppForm<TAssignOfferForm>
            schema={assignOfferFormSchema}
            onSubmit={onSubmit}
          >
            {({ register, control, formState: { errors } }) => (
              <div className="space-y-4">
                <AppSelectItem
                  name="offerId"
                  control={control}
                  label="Offer *"
                  placeholder="Select an offer"
                  options={offerOptions}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  labelClass="text-sm font-medium mb-2"
                  triggerClass="w-full border-input focus:border-ring focus:ring-ring/20"
                  contentClass="bg-card border-input"
                  itemClass="hover:bg-accent"
                />

                <AppInputField
                  name="startsAt"
                  type="datetime-local"
                  label="Starts At *"
                  register={register}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                  labelClass="text-sm font-medium flex items-center"
                />

                <AppInputField
                  name="endsAt"
                  type="datetime-local"
                  label="Ends At (optional)"
                  register={register}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                  labelClass="text-sm font-medium flex items-center"
                />

                <Button
                  type="submit"
                  className="w-full bg-primary font-semibold py-3 transition-all duration-300 transform cursor-pointer"
                >
                  Assign
                </Button>
              </div>
            )}
          </AppForm>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AssignOfferDialog;