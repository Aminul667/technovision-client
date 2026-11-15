export type TPromoProps = {
  id: string;
  displayId: number;
  title: string;
  value: number;
  type: "PERCENT" | "FIXED";
  icon: string;
  actionUrl: string | null;
  isFeatured: boolean;
  startsAt: string | null;
  endsAt: string | null;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
  updatedAt: string;
};
