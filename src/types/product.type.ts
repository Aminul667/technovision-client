import { TBrand, TCategory, TColor, TProduct } from "@/schema";
import { ProductConditionValue } from "@/constants/productCondition";

export type Product = {
  title: string;
  reviews: number;
  price: number;
  discountedPrice: number;
  id: number;
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
};

export type TCategoryProps = TCategory & {
  id: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
};

export type TBrandProps = TBrand & {
  id: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
};

export type TColorProps = TColor & {
  id: string;
  createdAt: string;
  updatedAt: string;
};

export type TColorsMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type TColorsResponse = {
  success: boolean;
  message: string;
  meta: TColorsMeta;
  data: TColorProps[];
};

export type TOfferType = "PERCENTAGE" | "FIXED_AMOUNT";

// Lightweight variant shape embedded in the admin product list response.
export type TProductVariantSummary = {
  id: string;
  displayId: number;
  sku: string;
  model: string;
  colorName: string | null;
  colorCode: string | null;
  condition: ProductConditionValue;
  stock: number;
  price: number;
  isActive: boolean;
};

export type TProductProps = TProduct & {
  slug: string;
  id: string;
  displayId: number;
  startingFromDiscountedPrice: number | null;
  startingFromOfferType?: TOfferType | null;
  startingFromOfferValue?: number | null;
  status: string;
  isDeleted: boolean;
  category: TCategory & { id: string };
  brand: TBrand & { id: string };
  variantCount: number;
  variants: TProductVariantSummary[];
  isNewArrival: boolean;
  isBestSelling: boolean;
  createdAt: string;
  updatedAt: string;
};

type VariantOffer = {
  id: string;
  name: string;
  type: TOfferType;
  value: number;
  startsAt: string;
  endsAt: string | null;
};

export type TVariantProps = {
  id: string;
  displayId: number;
  productId: string;
  model: string;
  sku?: string;
  colorName: string | null;
  colorCode: string | null;
  price: number;
  discountedPrice: number | null;
  stock: number;
  ram: string;
  storage: string;
  processor: string;
  cpuCore: string | null;
  gpuCore: string | null;
  condition: ProductConditionValue;
  others: Record<string, unknown> | null;
  screenSize: string;
  images: string[];
  offer: VariantOffer | null;
};

export type TProductDetailProps = Omit<TProductProps, "variants"> & {
  variants: TVariantProps[];
};
