"use client";

import { createVariant } from "@/actions/variant.action";
import { AppForm } from "@/components/app-form/app-form";
import AppUnitField from "@/components/app-form/fields/app-unit-field";
import {
  CAPACITY_UNITS,
  normalizeUnitValue,
  SCREEN_SIZE_UNITS,
} from "@/lib/unit-value";
import AppColorSelect from "@/components/app-form/fields/app-color-select";
import AppInputField from "@/components/app-form/fields/app-input-field";
import AppKeyValueField from "@/components/app-form/fields/app-key-value-field";
import AppMediaPicker from "@/components/app-form/fields/app-media-picker";
import AppSelectItem from "@/components/app-form/fields/app-select-item";
import { Button } from "@/components/ui/button";
import { productConditionOptions } from "@/constants/productCondition";
import { TVariant, variantSchema } from "@/schema";
import { TColorProps } from "@/types/product.type";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { toast } from "sonner";

const VariantForm = ({
  productId,
  colors,
  defaultValues,
}: {
  productId: string;
  colors: TColorProps[];
  defaultValues?: Partial<TVariant>;
}) => {
  const router = useRouter();
  const [formMethods, setFormMethods] =
    useState<UseFormReturn<TVariant> | null>(null);

  const onSubmit = async (data: TVariant) => {
    const variantData = {
      ...data,
      ram: normalizeUnitValue(data.ram, CAPACITY_UNITS),
      storage: normalizeUnitValue(data.storage, CAPACITY_UNITS),
      screenSize: normalizeUnitValue(data.screenSize, SCREEN_SIZE_UNITS),
      productId,
    };
    const toastId = toast.loading("Creating...");
    try {
      const res = await createVariant(variantData);
      if (res.error) {
        toast.error(res.error.message, { id: toastId });
        return;
      }
      formMethods?.reset();
      toast.success("Variant has been created", { id: toastId });
      router.push("/admin-dashboard/products");
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="w-full max-w-3xl m-auto p-2 md:p-4 border-b border-border bg-muted/50 rounded-md mt-10">
      <AppForm<TVariant>
        onMethods={setFormMethods}
        schema={variantSchema}
        onSubmit={onSubmit}
        defaultValues={defaultValues ?? { images: [] }}
      >
        {({ register, control, setValue, formState: { errors } }) => (
          <div className="space-y-5 w-full">
            <AppInputField
              name="sku"
              type="text"
              label="SKU (Stock Keeping Unit) *"
              placeholder="[name]-[year]-[brand]-[model]-[color]"
              register={register}
              errors={errors}
              containerClass="space-y-2 w-full"
              inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
              labelClass="text-sm font-medium flex items-center"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
              <AppInputField
                name="model"
                type="text"
                label="Model *"
                placeholder="The product model"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
              <AppColorSelect
                control={control}
                setValue={setValue}
                codeName="colorCode"
                nameName="colorName"
                label="Color"
                placeholder="Select a variant color"
                colors={colors || []}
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
                name="price"
                type="number"
                label="Price *"
                placeholder="Give your variant a price"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
              <AppInputField
                name="stock"
                type="number"
                label="Stock *"
                placeholder="Currently in stock"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
              <AppUnitField
                name="ram"
                control={control}
                units={CAPACITY_UNITS}
                label="Ram"
                placeholder="e.g. 16"
                defaultUnit="GB"
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                triggerClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
              <AppUnitField
                name="storage"
                control={control}
                units={CAPACITY_UNITS}
                label="Storage"
                placeholder="e.g. 512"
                defaultUnit="GB"
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                triggerClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
              <AppInputField
                name="processor"
                type="text"
                label="Processor"
                placeholder="Processor of the variant"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
              <AppUnitField
                name="screenSize"
                control={control}
                units={SCREEN_SIZE_UNITS}
                label="Screen Size"
                placeholder="e.g. 15.6"
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5">
              <AppInputField
                name="cpuCore"
                type="text"
                label="CPU Core"
                placeholder="CPU core count"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
              <AppInputField
                name="gpuCore"
                type="text"
                label="GPU Core"
                placeholder="GPU core count"
                register={register}
                errors={errors}
                containerClass="space-y-2 w-full"
                inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
                labelClass="text-sm font-medium flex items-center"
              />
            </div>

            <AppSelectItem
              name="condition"
              control={control}
              label="Condition *"
              placeholder="Select product condition"
              options={productConditionOptions}
              errors={errors}
              containerClass="space-y-2 w-full"
              labelClass="text-sm font-medium mb-2"
              triggerClass="w-full border-input focus:border-ring focus:ring-ring/20"
              contentClass="bg-card border-input"
              itemClass="hover:bg-accent"
            />

            <AppKeyValueField
              name="others"
              control={control}
              setValue={setValue}
              errors={errors}
              label="Other Specifications"
              keyPlaceholder="Specification name"
              valuePlaceholder="Specification value"
              addButtonText="Add Specification"
              containerClass="space-y-2 w-full"
              inputClass="bg-card border-input focus:border-ring focus:ring-ring/20"
              labelClass="text-sm font-medium flex items-center"
            />

            <AppMediaPicker
              name="images"
              control={control}
              label="Images *"
              errors={errors}
              addButtonText="Add Image"
              containerClass="space-y-2 w-full"
              labelClass="text-sm font-medium flex items-center"
            />

            {/* Submit Button */}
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

export default VariantForm;
