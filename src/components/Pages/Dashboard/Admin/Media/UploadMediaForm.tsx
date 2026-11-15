"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { uploadMediaFiles } from "@/lib/upload-media";
import { AppForm } from "@/components/app-form/app-form";
import AppFileUploader from "@/components/app-form/fields/app-file-uploader";
import { Button } from "@/components/ui/button";

const uploadFormSchema = z.object({
  images: z
    .array(z.instanceof(File))
    .min(1, "At least one image is required.")
    .max(5, "Maximum 5 images can be uploaded at a time."),
});

type TUploadForm = z.infer<typeof uploadFormSchema>;

const UploadMediaForm = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [formKey, setFormKey] = useState(0);

  const onSubmit = async (data: TUploadForm) => {
    const toastId = toast.loading("Uploading...");
    try {
      const res = await uploadMediaFiles(data.images);
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        // Some files may still have uploaded; show them in the gallery.
        if (res.data) startTransition(() => router.refresh());
        return;
      }
      setFormKey((prev) => prev + 1);
      startTransition(() => router.refresh());
      toast.success("Media uploaded successfully!", { id: toastId });
    } catch {
      toast.error("Something went wrong", { id: toastId });
    }
  };

  return (
    <div className="max-w-3xl m-auto p-2 md:p-4 border-b border-border bg-muted/50 rounded-md">
      <AppForm<TUploadForm>
        key={formKey}
        schema={uploadFormSchema}
        onSubmit={onSubmit}
      >
        {({ control, formState: { errors, isSubmitting } }) => (
          <div className="space-y-5">
            <AppFileUploader
              name="images"
              control={control}
              errors={errors}
              label="Upload Images"
              maxImages={5}
              maxFileSizeMB={5}
            />
            <Button
              type="submit"
              disabled={isSubmitting || isPending}
              className="w-full bg-primary font-semibold py-3 disabled:opacity-70"
            >
              {isSubmitting || isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Uploading...
                </span>
              ) : (
                "Upload"
              )}
            </Button>
          </div>
        )}
      </AppForm>
    </div>
  );
};

export default UploadMediaForm;

// development branch