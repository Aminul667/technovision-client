import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

const ProductDetailLoading = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12">
        {/* Image gallery */}
        <div className="space-y-4 min-w-0">
          <Card className="py-0 overflow-hidden">
            <Skeleton className="aspect-square w-full rounded-none" />
          </Card>
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="size-20 shrink-0 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="space-y-4">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-7 w-4/5" />
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-px w-full" />
          <Skeleton className="h-9 w-32" />
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-px w-full" />
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-6">
                <Skeleton className="h-4 w-24 shrink-0" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
          </div>
          <Skeleton className="h-11 w-full rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default ProductDetailLoading;