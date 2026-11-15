
"use client";

import { createProduct } from "@/actions/product.action";
import { AppForm } from "@/components/app-form/app-form";
import AppComboboxField from "@/components/app-form/fields/app-combobox-field";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppTagsField from "@/components/app-form/fields/app-tags-field";
import TiptapEditor from "@/components/Shared/UI/TiptapEditor";
import { Button } from "@/components/ui/button";
import { toOptions } from "@/lib/utils";
import { productSchema, TProduct } from "@/schema/product.schema";
import { TBrandProps, TCategoryProps } from "@/types/product.type";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { toast } from "sonner";

const AddPrductForm = ({
  categories,
  brands,
}: {
  categories?: TCategoryProps[];
  brands?: TBrandProps[];
}) => {
  const router = useRouter();
  const [formMethods, setFormMethods] =
    useState<UseFormReturn<TProduct> | null>(null);

  const onSubmit = async (data: TProduct) => {
    const toastId = toast.loading("Creating...");
    try {
      const res = await createProduct(data);
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }

      formMethods?.reset();
      toast.success("Product has been created", { id: toastId });
      router.push("/admin-dashboard/products");
    } catch {
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="max-w-3xl m-auto p-2 md:p-4 border-b border-border bg-muted/50 rounded-md mt-10">
      <AppForm<TProduct>
        onMethods={setFormMethods}
        schema={productSchema}
        onSubmit={onSubmit}
        className=""
      >
        {({ register, control, formState: { errors } }) => (
          <div className="space-y-5">
            <AppInputField
              name="title"
              type="text"
              label="Title *"
              placeholder="Give your product a title"
              register={register}
              errors={errors}
              containerClass="space-y-2 w-full"
              inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
              labelClass="text-sm font-medium flex items-center"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
              <AppComboboxField
                name="categoryId"
                control={control}
                label="Category *"
                placeholder="Select a product category"
                options={toOptions(categories || [], "id", "name")}
                errors={errors}
                containerClass="space-y-2 w-full"
                labelClass="text-sm font-medium mb-2"
                triggerClass="w-full border-input focus:border-ring focus:ring-ring/20"
                contentClass="bg-card border-input"
                itemClass="hover:bg-accent"
              />

              <AppComboboxField
                name="brandId"
                control={control}
                label="Brand *"
                placeholder="Select a product brand"
                options={toOptions(brands || [], "id", "name")}
                errors={errors}
                containerClass="space-y-2 w-full"
                labelClass="text-sm font-medium mb-2"
                triggerClass="w-full border-input focus:border-ring focus:ring-ring/20"
                contentClass="bg-card border-input"
                itemClass="hover:bg-accent"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
              <AppInputField
                name="startingFromPrice"
                type="number"
                label="Price *"
                placeholder="Give your product a base price"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
              <AppInputField
                name="averageRating"
                type="number"
                label="Average Rating *"
                placeholder="Give your product a rating"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
            </div>

            <AppInputField
              name="thumbnail"
              type="text"
              label="Image URL"
              placeholder="Image URL of the product"
              register={register}
              errors={errors}
              containerClass="space-y-2 w-full"
              inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
              labelClass="text-sm font-medium flex items-center"
            />

            <AppTagsField
              name="tags"
              control={control}
              label="Tags"
              placeholder="Type a tag and press Enter"
              errors={errors}
              containerClass="space-y-2 w-full"
              inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
              labelClass="text-sm font-medium flex items-center"
            />

            <TiptapEditor
              name="description"
              control={control}
              label="Description"
              errors={errors}
            />

            {/* Sign In Button */}
            <Button
              type="submit"
              className="w-full bg-primary font-semibold py-3 transition-all duration-300 transform cursor-pointer"
            >
              Submit
            </Button>
          </div>
        )}
      </AppForm>
    </div>
  );
};

export default AddPrductForm;
