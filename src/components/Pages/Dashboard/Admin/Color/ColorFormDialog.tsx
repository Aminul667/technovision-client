"use client";

import { createColor, editColor } from "@/actions/color.action";
import { AppForm } from "@/components/app-form/app-form";
import AppInputField from "@/components/app-form/fields/app-input-field";
import FormDialogFooter from "@/components/Shared/UI/FormDialogFooter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import useUrlFormModal from "@/hooks/useUrlFormModal";
import { colorSchema, TColor } from "@/schema";
import { TColorProps } from "@/types/product.type";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/** Add / edit colour modal (?create=1 or ?edit=<id>). */
const ColorFormDialog = ({
  colors = [],
  open: openProp,
  onOpenChange,
}: {
  colors?: TColorProps[];
  /** Controlled create-only mode (header Actions menu). Omit for URL mode. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) => {
  const router = useRouter();
  const { open, editing, close } = useUrlFormModal(
    colors,
    openProp !== undefined && onOpenChange
      ? { open: openProp, onOpenChange }
      : undefined,
  );
  const isEdit = !!editing;

  const onSubmit = async (data: TColor) => {
    const toastId = toast.loading(isEdit ? "Saving..." : "Creating...");
    try {
      const res = isEdit
        ? await editColor(editing.id, data)
        : await createColor(data);
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }
      toast.success(isEdit ? "Colour updated" : "Colour created", {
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
          <DialogTitle>{isEdit ? "Edit colour" : "Add colour"}</DialogTitle>
          <DialogDescription>
            Colours are offered when creating product variants.
          </DialogDescription>
        </DialogHeader>

        <AppForm<TColor>
          key={editing?.id ?? "new"}
          schema={colorSchema}
          onSubmit={onSubmit}
          defaultValues={
            editing ? { name: editing.name, code: editing.code } : undefined
          }
        >
          {({ register, watch, formState: { errors, isSubmitting } }) => {
            const code = watch("code");
            return (
              <div className="space-y-5">
                <AppInputField
                  name="name"
                  type="text"
                  label="Name *"
                  placeholder="e.g. Space Grey"
                  register={register}
                  errors={errors}
                  containerClass="space-y-2 w-full"
                  inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                  labelClass="text-sm font-medium flex items-center"
                />
                <div className="flex items-end gap-3">
                  <AppInputField
                    name="code"
                    type="text"
                    label="Colour Code *"
                    placeholder="e.g. #4B4B4B"
                    register={register}
                    errors={errors}
                    containerClass="space-y-2 w-full"
                    inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                    labelClass="text-sm font-medium flex items-center"
                  />
                  {/* Live preview of whatever CSS colour is typed */}
                  <span
                    aria-hidden
                    title="Preview"
                    className="mb-px size-9 shrink-0 rounded-md border border-border"
                    style={{ backgroundColor: code || "transparent" }}
                  />
                </div>
                <FormDialogFooter
                  onCancel={close}
                  isSubmitting={isSubmitting}
                  isEdit={isEdit}
                  createLabel="Add colour"
                />
              </div>
            );
          }}
        </AppForm>
      </DialogContent>
    </Dialog>
  );
};

export default ColorFormDialog;
