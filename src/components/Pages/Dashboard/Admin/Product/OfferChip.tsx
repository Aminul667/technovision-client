import { TProductProps } from "@/types/product.type";
import { getOfferLabel } from "@/lib/offer";

// Renders the product-level offer as a small chip; nothing when there is no
// effective discount.
const OfferChip = ({ product }: { product: TProductProps }) => {
  const label = getOfferLabel({
    price: product.startingFromPrice,
    discountedPrice: product.startingFromDiscountedPrice,
    offerType: product.startingFromOfferType,
    offerValue: product.startingFromOfferValue,
  });

  if (!label) return null;

  return (
    <span className="inline-flex rounded-full bg-destructive/10 px-1.5 py-0.5 text-[10px] font-semibold text-destructive">
      {label}
    </span>
  );
};

export default OfferChip;