import {
  BadgeCheck,
  RotateCcw,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

export type TrustBadge = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
};

// Shared by the home page trust strip and the footer's top band.
// Keep the two surfaces in sync by editing only this list.
export const TRUST_BADGES: TrustBadge[] = [
  { icon: Truck, title: "Free Delivery", subtitle: "On every UK order" },
  { icon: RotateCcw, title: "Easy Returns", subtitle: "30-day return policy" },
  { icon: ShieldCheck, title: "Secure Payment", subtitle: "100% protected" },
  { icon: BadgeCheck, title: "6-Month Warranty", subtitle: "On every device" },
];