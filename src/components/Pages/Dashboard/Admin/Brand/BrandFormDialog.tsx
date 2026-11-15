"use client";

import { createBrand, editBrand } from "@/actions/brand.action";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppMediaPicker from "@/components/app-form/fields/app-media-picker";
import FormDialogFooter from "@/components/Shared/UI/FormDialogFooter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import useUrlFormModal from "@/hooks/useUrlFormModal";
import { brandSchema, TBrand } from "@/schema";
import { TBrandProps } from "@/types/product.type";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/** Add / edit brand modal (?create=1 or ?edit=<id>). */
const BrandFormDialog = ({
  brands = [],
  open: openProp,
  onOpenChange,
}: {
  brands?: TBrandProps[];
  /** Controlled create-only mode (header Actions menu). Omit for URL mode. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  const router = useRouter();
  const { open, editing, close } = useUrlFormModal(
    brands,
    openProp !== undefined && onOpenChange
      ? { open: openProp, onOpenChange }
      : undefined,
  );
  const isEdit = !!editing;

  const onSubmit = async (data: TBrand) => {
    const toastId = toast.loading(isEdit ? "Saving..." : "Creating...");
    try {
      const res = isEdit
        ? await editBrand(editing.id, data)
        : await createBrand(data);
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }
      toast.success(isEdit ? "Brand updated" : "Brand created", {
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
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit brand" : "Add brand"}</DialogTitle>
          <DialogDescription>
            The brand logo appears in the shop and next to products.
          </DialogDescription>
        </DialogHeader>

        <AppForm<TBrand>
          key={editing?.id ?? "new"}
          schema={brandSchema}
          onSubmit={onSubmit}
          defaultValues={
            editing
              ? { name: editing.name, image: editing.image ?? "" }
              : undefined
          }
        >
          {({ register, control, formState: { errors, isSubmitting } }) => (
            <div className="space-y-5">
              <AppInputField
                name="name"
                type="text"
                label="Name *"
                placeholder="Give your brand a name"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
              <AppMediaPicker
                name="image"
                control={control}
                label="Logo"
                errors={errors}
                addButtonText="Add Image"
                single
                containerClass="space-y-2 w-full"
                labelClass="text-sm font-medium flex items-center"
              />
              <FormDialogFooter
                onCancel={close}
                isSubmitting={isSubmitting}
                isEdit={isEdit}
                createLabel="Add brand"
              />
            </div>
          )}
        </AppForm>
      </DialogContent>
    </Dialog>
  );
};

export default BrandFormDialog;
