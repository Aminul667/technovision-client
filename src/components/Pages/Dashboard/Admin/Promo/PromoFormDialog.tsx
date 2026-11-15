"use client";

import { createPromo, updatePromo } from "@/actions/promo.action";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppMediaPicker from "@/components/app-form/fields/app-media-picker";
import AppSelectItem from "@/components/app-form/fields/app-select-item";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { PROMO_TYPE_OPTIONS } from "@/constants/constant";
import { promoFormSchema, TPromoForm, TPromoPayload } from "@/schema";
import { TPromoProps } from "@/types";
import { CloudUpload, Info, Loader2 } from "lucide-react";
import useUrlFormModal from "@/hooks/useUrlFormModal";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// datetime-local inputs need "YYYY-MM-DDTHH:mm" in the viewer's local time.
const toDatetimeLocal = (iso: string | null) => {
  if (!iso) return "";
  const date = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const inputClass = "bg-card border-input focus:border-ring focus:ring-ring/20";
const labelClass = "text-sm font-medium flex items-center";

/**
 * Create / edit promo modal, driven by the URL:
 *   ?create=1      → create a new promo
 *   ?edit=<id>     → edit that promo (pre-filled from `promos`)
 * Closing removes the parameter. The icon picker opens its own dialog on top
 * of this one (Radix stacks nested dialogs correctly).
 */
const PromoFormDialog = ({
  promos = [],
  open: openProp,
  onOpenChange,
}: {
  promos?: TPromoProps[];
  /** Controlled create-only mode (header Actions menu). Omit for URL mode. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  const router = useRouter();
  const { open, editing: promo, close } = useUrlFormModal(
    promos,
    openProp !== undefined && onOpenChange
      ? { open: openProp, onOpenChange }
      : undefined,
  );
  const isEdit = !!promo;

  const defaultValues: TPromoForm | undefined = promo
    ? {
        title: promo.title,
        type: promo.type,
        value: promo.value,
        icon: promo.icon,
        actionUrl: promo.actionUrl ?? "",
        startsAt: toDatetimeLocal(promo.startsAt),
        endsAt: toDatetimeLocal(promo.endsAt),
      }
    : undefined;

  const onSubmit = async (data: TPromoForm) => {
    const toastId = toast.loading(isEdit ? "Saving..." : "Creating...");
    try {
      const payload: TPromoPayload = {
        title: data.title,
        type: data.type,
        value: data.value,
        icon: data.icon,
        ...(data.actionUrl ? { actionUrl: data.actionUrl } : {}),
        ...(data.startsAt
          ? { startsAt: new Date(data.startsAt).toISOString() }
          : {}),
        ...(data.endsAt ? { endsAt: new Date(data.endsAt).toISOString() } : {}),
      };

      const res = isEdit
        ? await updatePromo(promo.id, payload)
        : await createPromo(payload);

      if (res.error) {
        // Keep the modal open so nothing typed is lost.
        toast.error(res.error.message, { id: toastId });
        return;
      }

      toast.success(isEdit ? "Promo updated" : "Promo created", {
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
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit promo" : "Create promo"}</DialogTitle>
          <DialogDescription>
            Promotional adverts highlight sales and campaigns. Only featured,
            active promos within their dates appear in the shop.
          </DialogDescription>
        </DialogHeader>

        {/* key: remount with fresh defaults whenever a different promo opens */}
        <AppForm<TPromoForm>
          key={promo?.id ?? "new"}
          schema={promoFormSchema}
          onSubmit={onSubmit}
          defaultValues={defaultValues}
        >
          {({ register, control, formState: { errors, isSubmitting } }) => (
            <div className="space-y-5">
              <AppInputField
                name="title"
                type="text"
                label="Title *"
                placeholder="Give your promo a title"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass={inputClass}
                labelClass={labelClass}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <AppSelectItem
                  name="type"
                  control={control}
                  label="Promo Type *"
                  placeholder="Select promo type"
                  options={PROMO_TYPE_OPTIONS}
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
                  placeholder="Enter promo value"
                  register={register}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  inputClass={inputClass}
                  labelClass={labelClass}
                />
              </div>

              <div className="space-y-2">
                <Label className={labelClass}>Icon *</Label>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AppMediaPicker
                    name="icon"
                    control={control}
                    errors={errors}
                    single
                    containerClass="w-full"
                    tileClass="col-span-full h-24 flex-row gap-4 rounded-lg border-primary/50 bg-card hover:border-primary hover:bg-primary/5"
                    tileContent={
                      <>
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <CloudUpload className="size-5" />
                        </span>
                        <span className="text-left">
                          <span className="block text-sm font-semibold text-primary">
                            Upload icon
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            PNG, JPG, WebP or GIF (max. 5MB)
                          </span>
                        </span>
                      </>
                    }
                  />
                  <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <Info className="size-5 shrink-0 text-primary" />
                    <p className="text-sm text-muted-foreground">
                      Use a simple, high-contrast icon that represents your
                      promo.
                    </p>
                  </div>
                </div>
              </div>

              <AppInputField
                name="actionUrl"
                type="url"
                label="Action URL (optional)"
                placeholder="https://example.com/summer-sale"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass={inputClass}
                labelClass={labelClass}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <AppInputField
                  name="startsAt"
                  type="datetime-local"
                  label="Starts At (optional)"
                  register={register}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  inputClass={inputClass}
                  labelClass={labelClass}
                />

                <AppInputField
                  name="endsAt"
                  type="datetime-local"
                  label="Ends At (optional)"
                  register={register}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  inputClass={inputClass}
                  labelClass={labelClass}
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
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="size-4 animate-spin" />
                      {isEdit ? "Saving..." : "Creating..."}
                    </span>
                  ) : isEdit ? (
                    "Save changes"
                  ) : (
                    "Create promo"
                  )}
                </Button>
              </div>
            </div>
          )}
        </AppForm>
      </DialogContent>
    </Dialog>
  );
};

export default PromoFormDialog;
