import ProductDetail from "@/components/Pages/Dashboard/Admin/Product/ProductDetail";
import { productService } from "@/services/product.service";

const AdminSingleProductPage = async ({
  params,
}: {
  params: Promise<{ productId: string }>;
}) => {
  const { productId } = await params;

  const { data, error } = await productService.getProductByIdForAdmin(productId);

  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const product = data.data;

  return (
    <div>
      <div className="border-b border-border bg-muted/50 rounded-md mb-10">
        <div className="mx-auto max-w-2xl px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <h1 className="text-3xl font-bold text-foreground">
              Product Details
            </h1>
          </div>
          <p className="text-muted-foreground">View and manage this product</p>
        </div>
      </div>
      <ProductDetail product={product} />
    </div>
  );
};

export default AdminSingleProductPage;
