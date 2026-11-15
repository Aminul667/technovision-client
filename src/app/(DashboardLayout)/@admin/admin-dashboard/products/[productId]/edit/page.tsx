import EditProductForm from "@/components/Pages/Dashboard/Admin/Product/EditProductForm";
import { brandService } from "@/services/brand.service";
import { categoryService } from "@/services/category.service";
import { productService } from "@/services/product.service";

const EditProductPage = async ({
  params,
}: {
  params: Promise<{ productId: string }>;
}) => {
  const { productId } = await params;

  const [productRes, categoriesRes, brandsRes] = await Promise.all([
    productService.getProductByIdForAdmin(productId),
    categoryService.getCategories(),
    brandService.getBrands(),
  ]);

  if (productRes.error || !productRes.data) {
    return <p className="text-destructive">Failed to load product</p>;
  }

  const product = productRes.data.data;

  return (
    <div>
      <div className="border-b border-border bg-muted/50 rounded-md">
        <div className="mx-auto max-w-2xl px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <h1 className="text-3xl font-bold text-foreground">Edit Product</h1>
          </div>
          <p className="text-muted-foreground">Update product details</p>
        </div>
      </div>
      <EditProductForm
        productId={productId}
        defaultValues={{
          title: product.title,
          description: product.description,
          startingFromPrice: product.startingFromPrice,
          averageRating: product.averageRating,
          thumbnail: product.thumbnail,
          categoryId: product.categoryId,
          brandId: product.brandId,
          tags: product.tags ?? [],
        }}
        categories={categoriesRes?.data?.data ?? []}
        brands={brandsRes?.data?.data ?? []}
      />
    </div>
  );
};

export default EditProductPage;
