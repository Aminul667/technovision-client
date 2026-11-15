import VariantForm from "@/components/Pages/Dashboard/Admin/Variants/VariantForm";
import { TVariant } from "@/schema";
import { colorService } from "@/services/color.service";
import { variantService } from "@/services/variant.service";

const NewVariantPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ productId: string }>;
  searchParams: Promise<{ duplicateFrom?: string; sku?: string }>;
}) => {
  const { productId } = await params;
  const { duplicateFrom, sku } = await searchParams;

  const colors = await colorService.getColors({ limit: "all" });

  // When arriving via "Duplicate", prefill the form with the source variant's
  // values so the admin can review and save (or discard) it. Nothing is
  // persisted until the admin submits the form.
  let defaultValues: Partial<TVariant> | undefined;
  if (duplicateFrom) {
    const { data, error } = await variantService.getVariantById(duplicateFrom);
    const source = data?.data;
    if (!error && source) {
      defaultValues = {
        sku: sku ?? "",
        model: source.model,
        colorName: source.colorName ?? "",
        colorCode: source.colorCode ?? "",
        price: source.price,
        stock: source.stock,
        ram: source.ram ?? "",
        storage: source.storage ?? "",
        processor: source.processor ?? "",
        screenSize: source.screenSize ?? "",
        cpuCore: source.cpuCore ?? "",
        gpuCore: source.gpuCore ?? "",
        condition: source.condition ?? "New",
        others: source.others ?? undefined,
        images: source.images,
      };
    }
  }

  return (
    <>
      <VariantForm
        productId={productId}
        colors={colors?.data.data}
        defaultValues={defaultValues}
      />
    </>
  );
};

export default NewVariantPage;