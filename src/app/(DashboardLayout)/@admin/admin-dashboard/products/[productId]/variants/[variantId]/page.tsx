import VariantDetail from "@/components/Pages/Dashboard/Admin/Variants/VariantDetail";
import { variantService } from "@/services/variant.service";

const SingleVariantPage = async ({
  params,
}: {
  params: Promise<{ productId: string; variantId: string }>;
}) => {
  const { productId, variantId } = await params;

  const { data, error } = await variantService.getVariantById(variantId);

  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const variant = data.data;

  return (
    <div>
      <div className="border-b border-border bg-muted/50 rounded-md mb-10">
        <div className="mx-auto max-w-2xl px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <h1 className="text-3xl font-bold text-foreground">
              Variant Details
            </h1>
          </div>
          <p className="text-muted-foreground">View and manage this variant</p>
        </div>
      </div>
      <VariantDetail variant={variant} productId={productId} />
    </div>
  );
};

export default SingleVariantPage;
