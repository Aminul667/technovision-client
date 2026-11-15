"use client";

import BrandFormDialog from "@/components/Pages/Dashboard/Admin/Brand/BrandFormDialog";
import CategoryFormDialog from "@/components/Pages/Dashboard/Admin/Category/CategoryFormDialog";
import ColorFormDialog from "@/components/Pages/Dashboard/Admin/Color/ColorFormDialog";
import OfferFormDialog from "@/components/Pages/Dashboard/Admin/Offer/OfferFormDialog";
import PromoFormDialog from "@/components/Pages/Dashboard/Admin/Promo/PromoFormDialog";
import InviteAdminDialog from "@/components/Pages/Dashboard/Admin/Team/InviteAdminDialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Award,
  ChevronDown,
  CircleEllipsis,
  Megaphone,
  Palette,
  Shapes,
  ShoppingBag,
  Tags,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type TModal = "category" | "brand" | "colour" | "offer" | "promo" | "invite";

// Labels match the corresponding page buttons; icons match the sidebar where
// the sidebar has one.
const CREATE_ACTIONS: { key: TModal; label: string; icon: LucideIcon }[] = [
  { key: "category", label: "Add Category", icon: Shapes },
  { key: "brand", label: "Add Brand", icon: Award },
  { key: "colour", label: "Add Colour", icon: Palette },
  { key: "offer", label: "Create Offer", icon: Tags },
  { key: "promo", label: "Create Promo", icon: Megaphone },
];

/**
 * "Actions" in the dashboard header: quick *create* actions that open their
 * modal on top of the current page (navigation lives in the sidebar). The
 * modals open in controlled mode, so they don't touch the URL and can't clash
 * with a list page's own ?create=1 modal. Add Product stays a page link — its
 * form is too large for a modal.
 */
const DashboardHeaderActions = ({
  isSuperAdmin = false,
}: {
  isSuperAdmin?: boolean;
}) => {
  const [active, setActive] = useState<TModal | null>(null);

  // Only the active modal is mounted, so closed ones (e.g. the media pickers)
  // don't fetch anything in the background.
  const modalProps = (key: TModal) => ({
    open: active === key,
    onOpenChange: (open: boolean) => setActive(open ? key : null),
  });

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="h-10 rounded-xl bg-primary/10 px-4 font-semibold text-primary shadow-none transition-colors hover:bg-primary/20"
          >
            <CircleEllipsis />
            Actions
            <ChevronDown className="size-3.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={8} className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href="/admin-dashboard/products/new">
                <ShoppingBag />
                Add Product
              </Link>
            </DropdownMenuItem>
            {CREATE_ACTIONS.map((action) => (
              <DropdownMenuItem
                key={action.key}
                className="cursor-pointer"
                onSelect={() => setActive(action.key)}
              >
                <action.icon />
                {action.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>

          {isSuperAdmin && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer"
                onSelect={() => setActive("invite")}
              >
                <UserPlus />
                Invite Admin
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {active === "category" && <CategoryFormDialog {...modalProps("category")} />}
      {active === "brand" && <BrandFormDialog {...modalProps("brand")} />}
      {active === "colour" && <ColorFormDialog {...modalProps("colour")} />}
      {active === "offer" && <OfferFormDialog {...modalProps("offer")} />}
      {active === "promo" && <PromoFormDialog {...modalProps("promo")} />}
      {isSuperAdmin && active === "invite" && (
        <InviteAdminDialog {...modalProps("invite")} />
      )}
    </>
  );
};

export default DashboardHeaderActions;
