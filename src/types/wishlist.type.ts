import { TOfferType } from "./product.type";

export type TWishlistProductCategory = {
  id: string;
  name: string;
};

export type TWishlistProductBrand = {
  id: string;
  name: string;
};

export type TWishlistProduct = {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  startingFromPrice: number;
  startingFromDiscountedPrice: number | null;
  startingFromOfferType?: TOfferType | null;
  startingFromOfferValue?: number | null;
  averageRating: number;
  status: "ACTIVE" | "INACTIVE";
  isDeleted: boolean;
  category: TWishlistProductCategory;
  brand: TWishlistProductBrand;
};

export type TWishlistItem = {
  id: string;
  addedAt: string;
  product: TWishlistProduct;
};

export type TWishlist = {
  items: TWishlistItem[];
  totalItems: number;
};