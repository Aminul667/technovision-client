import EditVariantForm from "@/components/Pages/Dashboard/Admin/Variants/EditVariantForm";
import { colorService } from "@/services/color.service";
import { variantService } from "@/services/variant.service";

const EditVariantPage = async ({
  params,
}: {
  params: Promise<{ productId: string; variantId: string }>;
}) => {
  const { productId, variantId } = await params;
  const [variantRes, colorsRes] = await Promise.all([
    variantService.getVariantById(variantId),
    colorService.getColors({ limit: "all" }),
  ]);

  if (variantRes.error || !variantRes.data) {
    return <div>Failed to load variant</div>;
  }

  const variant = variantRes.data.data;

  return (
    <EditVariantForm
      variantId={variantId}
      productId={productId}
      defaultValues={{
        sku: variant.sku,
        model: variant.model,
        colorName: variant.colorName ?? "",
        colorCode: variant.colorCode ?? "",
        price: variant.price,
        stock: variant.stock,
        ram: variant.ram ?? "",
        storage: variant.storage ?? "",
        processor: variant.processor ?? "",
        screenSize: variant.screenSize ?? "",
        cpuCore: variant.cpuCore ?? "",
        gpuCore: variant.gpuCore ?? "",
        condition: variant.condition ?? "New",
        others: variant.others ?? undefined,
        images: variant.images,
      }}
      colors={colorsRes?.data?.data ?? []}
    />
  );
};

export default EditVariantPage;
