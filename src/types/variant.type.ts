import { TVariant } from "@/schema";

type Product = {
  id: string;
  title: string;
};

type VariantOffer = {
  id: string;
  name: string;
  type: "PERCENTAGE" | "FIXED_AMOUNT";
  value: number;
  startsAt: string;
  endsAt: string | null;
};

export type TVariantProps = TVariant & {
  id: string;
  displayId: number;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  product: Product;
  discountedPrice: number | null;
  offer: VariantOffer | null;
};
