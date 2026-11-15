import { TOffer } from "@/schema";

type AssignmentVariant = {
  id: string;
  sku: string;
  model: string;
  price: number;
};

export type TOfferAssignmentProps = {
  id: string;
  offerId: string;
  variantId: string;
  startsAt: string;
  endsAt: string | null;
  createdAt: string;
  updatedAt: string;
  variant: AssignmentVariant;
};

export type TOfferProps = TOffer & {
  id: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  assignments: TOfferAssignmentProps[];
};