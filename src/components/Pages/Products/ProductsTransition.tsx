"use client";

import { createContext, useContext, useTransition } from "react";
import { useRouter } from "next/navigation";

type ProductsTransitionContextValue = {
  isPending: boolean;
  /** Navigate (filter/sort/paginate) while tracking a pending state. */
  navigate: (url: string) => void;
};

const ProductsTransitionContext =
  createContext<ProductsTransitionContextValue | null>(null);

export const ProductsTransitionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const navigate = (url: string) => {
    startTransition(() => {
      router.push(url, { scroll: false });
    });
  };

  return (
    <ProductsTransitionContext.Provider value={{ isPending, navigate }}>
      {/* Global top progress bar while a filter/sort change loads */}
      {isPending && (
        <div className="fixed inset-x-0 top-0 z-[100] h-0.5 overflow-hidden bg-primary/10">
          <div className="h-full w-1/3 animate-[loadingbar_1s_ease-in-out_infinite] bg-primary" />
        </div>
      )}
      {children}
    </ProductsTransitionContext.Provider>
  );
};

export const useProductsTransition = () => {
  const ctx = useContext(ProductsTransitionContext);
  if (!ctx) {
    throw new Error(
      "useProductsTransition must be used within a ProductsTransitionProvider",
    );
  }
  return ctx;
};