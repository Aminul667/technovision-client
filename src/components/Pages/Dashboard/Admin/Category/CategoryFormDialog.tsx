"use client";

import { createCategory, editCategory } from "@/actions/category.action";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppMediaPicker from "@/components/app-form/fields/app-media-picker";
import AppSelectItem from "@/components/app-form/fields/app-select-item";
import FormDialogFooter from "@/components/Shared/UI/FormDialogFooter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { categoryConstant } from "@/constants/constant";
import useUrlFormModal from "@/hooks/useUrlFormModal";
import { categorySchema, TCategory } from "@/schema";
import { TCategoryProps } from "@/types/product.type";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/** Add / edit category modal (?create=1 or ?edit=<id>). */
const CategoryFormDialog = ({
  categories = [],
  open: openProp,
  onOpenChange,
}: {
  categories?: TCategoryProps[];
  /** Controlled create-only mode (header Actions menu). Omit for URL mode. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  const router = useRouter();
  const { open, editing, close } = useUrlFormModal(
    categories,
    openProp !== undefined && onOpenChange
      ? { open: openProp, onOpenChange }
      : undefined,
  );
  const isEdit = !!editing;

  const onSubmit = async (data: TCategory) => {
    const toastId = toast.loading(isEdit ? "Saving..." : "Creating...");
    try {
      const res = isEdit
        ? await editCategory(editing.id, data)
        : await createCategory(data);
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }
      toast.success(isEdit ? "Category updated" : "Category created", {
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
          <DialogTitle>{isEdit ? "Edit category" : "Add category"}</DialogTitle>
          <DialogDescription>
            Categories group products in the shop menu and filters.
          </DialogDescription>
        </DialogHeader>

        <AppForm<TCategory>
          key={editing?.id ?? "new"}
          schema={categorySchema}
          onSubmit={onSubmit}
          defaultValues={
            editing
              ? {
                  name: editing.name,
                  categoryType: editing.categoryType,
                  image: editing.image ?? "",
                }
              : undefined
          }
        >
          {({ register, control, formState: { errors, isSubmitting } }) => (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <AppInputField
                  name="name"
                  type="text"
                  label="Name *"
                  placeholder="Give your category a name"
                  register={register}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                  labelClass="text-sm font-medium flex items-center"
                />
                <AppSelectItem
                  name="categoryType"
                  control={control}
                  label="Type *"
                  placeholder="Select category type"
                  options={categoryConstant}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  labelClass="text-sm font-medium mb-2"
                  triggerClass="w-full border-input focus:border-ring focus:ring-ring/20"
                  contentClass="bg-card border-input"
                  itemClass="hover:bg-accent"
                />
              </div>
              <AppMediaPicker
                name="image"
                control={control}
                label="Image"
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
                createLabel="Add category"
              />
            </div>
          )}
        </AppForm>
      </DialogContent>
    </Dialog>
  );
};

export default CategoryFormDialog;
