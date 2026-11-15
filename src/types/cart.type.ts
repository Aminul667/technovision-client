import { ProductConditionValue } from "@/constants/productCondition";

export type TCartItemVariantProduct = {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
};

export type TCartItemVariant = {
  id: string;
  sku: string;
  model: string;
  colorName: string | null;
  colorCode: string | null;
  ram: string;
  storage: string;
  processor: string;
  screenSize: string;
  condition: ProductConditionValue;
  images: string[];
  stock: number;
  product: TCartItemVariantProduct;
};

export type TCartItem = {
  id: string;
  quantity: number;
  variant: TCartItemVariant;
  unitPrice: number;
  discountedPrice: number | null;
  discount: number;
  lineTotal: number;
  isAvailable: boolean;
};

export type TCart = {
  items: TCartItem[];
  cartTotal: number;
  totalItems: number;
};