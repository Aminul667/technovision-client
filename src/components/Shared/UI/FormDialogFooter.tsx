import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

/** Cancel + submit buttons used at the bottom of create/edit modals. */
const FormDialogFooter = ({
  onCancel,
  isSubmitting,
  isEdit,
  createLabel,
}: {
  onCancel: () => void;
  isSubmitting: boolean;
  isEdit: boolean;
  createLabel: string;
}) => (
  <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
    <Button
      type="button"
      variant="outline"
      onClick={onCancel}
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
        createLabel
      )}
    </Button>
  </div>
);

export default FormDialogFooter;
