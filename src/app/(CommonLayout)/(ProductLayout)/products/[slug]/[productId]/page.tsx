import { productService } from "@/services/product.service";
import ProductDetail from "@/components/Pages/Products/ProductDetail";
import { TProductDetailProps } from "@/types/product.type";
import { Metadata } from "next";
import { Suspense } from "react";
import SimilarProducts from "@/components/Pages/Products/SimilarProducts";

interface ProductDetailPageProps {
  params: Promise<{ slug: string; productId: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { productId } = await params;
  const { data } = await productService.getProductById(productId);
  const product = data?.data;

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.title,
    description: product.description?.replace(/<[^>]*>/g, "").slice(0, 160),
    openGraph: {
      title: product.title,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
  };
}

const ProductDetailPage = async ({ params }: ProductDetailPageProps) => {
  const { productId } = await params;
  const { data, error } = await productService.getProductById(productId);
  const product: TProductDetailProps | undefined = data?.data;

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <p className="text-lg font-medium">Product not found</p>
        <p className="text-sm mt-1">
          {error?.message ?? "The product you're looking for doesn't exist."}
        </p>
      </div>
    );
  }

  return (
    <>
      <ProductDetail product={product} />
      <Suspense fallback={null}>
        <SimilarProducts productId={product.id} />
      </Suspense>
    </>
  );
};

export default ProductDetailPage;