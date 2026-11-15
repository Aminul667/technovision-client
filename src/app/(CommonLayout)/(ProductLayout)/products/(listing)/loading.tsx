const ProductsLoading = () => {
  return (
    <div>
      {/* Results count & sort */}
      <div className="flex items-center justify-between mb-5">
        <div className="h-4 w-40 animate-pulse rounded bg-muted" />
        <div className="h-8 w-36 animate-pulse rounded-md bg-muted" />
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 justify-items-center">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="w-full max-w-45 rounded-md bg-card shadow-sm"
          >
            <div className="aspect-square animate-pulse rounded-md bg-muted" />
            <div className="space-y-2 px-2 py-2">
              <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
              <div className="h-3 w-3/4 animate-pulse rounded bg-muted" />
              <div className="h-3 w-2/5 animate-pulse rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsLoading;