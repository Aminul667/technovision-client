"use client";

import { createOffer, updateOffer } from "@/actions/offer.action";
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
import { OFFER_TYPE_OPTIONS } from "@/constants/constant";
import { offerSchema, TOffer } from "@/schema/offer.schema";
import { TOfferProps } from "@/types/offer.type";
import useUrlFormModal from "@/hooks/useUrlFormModal";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/**
 * Create / edit offer modal, driven by the URL so it survives refreshes and
 * works from links:
 *   ?create=1      → create a new offer
 *   ?edit=<id>     → edit that offer (pre-filled from `offers`)
 * Closing removes the parameter. Mount it on any page that lists offers.
 */
const OfferFormDialog = ({
  offers = [],
  open: openProp,
  onOpenChange,
}: {
  offers?: TOfferProps[];
  /** Controlled create-only mode (header Actions menu). Omit for URL mode. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  const router = useRouter();
  const { open, editing: editing, close } = useUrlFormModal(
    offers,
    openProp !== undefined && onOpenChange
      ? { open: openProp, onOpenChange }
      : undefined,
  );

  const onSubmit = async (data: TOffer) => {
    const toastId = toast.loading(editing ? "Saving..." : "Creating...");
    try {
      const res = editing
        ? await updateOffer(editing.id, data)
        : await createOffer(data);
      if (res.error) {
        // Keep the modal open so nothing typed is lost.
        toast.error(res.error.message, { id: toastId });
        return;
      }
      toast.success(editing ? "Offer updated" : "Offer created", {
        id: toastId,
      });
      close();
      router.refresh();
    } catch {
      toast.error("Something went wrong!", { id: toastId });
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit offer" : "Create offer"}</DialogTitle>
          <DialogDescription>
            {editing
              ? "Changes apply to every variant this offer is assigned to."
              : "Create the discount here, then assign it to variants from the offer's page."}
          </DialogDescription>
        </DialogHeader>

        {/* key: remount with fresh defaults whenever a different offer opens */}
        <AppForm<TOffer>
          key={editing?.id ?? "new"}
          schema={offerSchema}
          onSubmit={onSubmit}
          defaultValues={
            editing
              ? { name: editing.name, type: editing.type, value: editing.value }
              : undefined
          }
        >
          {({ register, control, formState: { errors, isSubmitting } }) => (
            <div className="space-y-5">
              <AppInputField
                name="name"
                type="text"
                label="Offer Name *"
                placeholder="Give your offer a name"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <AppSelectItem
                  name="type"
                  control={control}
                  label="Offer Type *"
                  placeholder="Select offer type"
                  options={OFFER_TYPE_OPTIONS}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  labelClass="text-sm font-medium mb-2"
                  triggerClass="w-full border-input focus:border-ring focus:ring-ring/20"
                  contentClass="bg-card border-input"
                  itemClass="hover:bg-accent"
                />

                <AppInputField
                  name="value"
                  type="number"
                  label="Value *"
                  placeholder="Enter offer value"
                  register={register}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                  labelClass="text-sm font-medium flex items-center"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={close}
                  disabled={isSubmitting}
                  className="cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {editing ? "Save changes" : "Create offer"}
                </Button>
              </div>
            </div>
          )}
        </AppForm>
      </DialogContent>
    </Dialog>
  );
};

export default OfferFormDialog;
