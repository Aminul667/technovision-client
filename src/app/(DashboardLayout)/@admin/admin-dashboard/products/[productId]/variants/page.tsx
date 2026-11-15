import VariantTable from "@/components/Pages/Dashboard/Admin/Variants/VariantTable";
import AddButton from "@/components/Shared/UI/AddButton";
import { variantService } from "@/services/variant.service";

const VariantsPage = async ({
  params,
}: {
  params: Promise<{ productId: string }>;
}) => {
  const { productId } = await params;

  const { data, error } = await variantService.getVariantsByProductForAdmin(productId);

  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const productVariants = data.data;

  return (
    <div>
      <div className="border-b border-border bg-muted/50 rounded-md mb-10">
        <div className="mx-auto max-w-2xl px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <h1 className="text-3xl font-bold text-foreground">Variants</h1>
          </div>
          <p className="text-muted-foreground">Manage your product variants</p>
          <AddButton url={`/admin-dashboard/products/${productId}/variants/new`} text="Add Variant"/>
        </div>
      </div>
      <VariantTable variants={productVariants} />
    </div>
  );
};

export default VariantsPage;
