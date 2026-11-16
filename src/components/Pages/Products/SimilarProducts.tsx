import ProductCarousel from "@/components/Pages/Home/ProductCarousel";
import { assistantService } from "@/services/assistant.service";

// Rendered under the product detail page inside <Suspense>, so it streams in
// after the product itself and never delays it. Renders nothing when there
// are no matches (e.g. the product isn't indexed yet).
const SimilarProducts = async ({ productId }: { productId: string }) => {
  const { data: products } = await assistantService.getSimilarProducts(productId);

  if (!products?.length) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <h2 className="mb-6 text-xl sm:text-2xl font-bold tracking-tight text-foreground">
        You may also like
      </h2>
      <ProductCarousel products={products} />
    </section>
  );
};

export default SimilarProducts;
