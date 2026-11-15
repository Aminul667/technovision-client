import { TOfferType } from "@/types/product.type";

// Savings label for a discounted price: "10% off" (PERCENTAGE) or
// "£100 off" (FIXED_AMOUNT). When offer metadata is missing, falls back to
// the computed saving. Returns null when there is no effective discount.
export const getOfferLabel = ({
  price,
  discountedPrice,
  offerType,
  offerValue,
}: {
  price: number;
  discountedPrice?: number | null;
  offerType?: TOfferType | null;
  offerValue?: number | null;
}): string | null => {
  if (discountedPrice == null || discountedPrice >= price) return null;

  if (offerType === "PERCENTAGE" && offerValue != null) {
    return `${offerValue}% off`;
  }
  if (offerType === "FIXED_AMOUNT" && offerValue != null) {
    return `£${offerValue.toLocaleString()} off`;
  }
  return `£${(price - discountedPrice).toLocaleString()} off`;
};