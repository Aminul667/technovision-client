"use client";

import * as React from "react";
import {
  ClipboardList,
  Heart,
  LayoutDashboard,
  Megaphone,
  ShoppingBag,
  SlidersHorizontal,
  Tags,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar";
import { isAdminRole, isSuperAdmin } from "@/constants/role";

const adminNav = [
  {
    title: "Dashboard",
    url: "/admin-dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Products",
    url: "#",
    icon: ShoppingBag,
    isActive: true,
    items: [
      { title: "All Products", url: "/admin-dashboard/products" },
      { title: "Add A Product", url: "/admin-dashboard/products/new" },
    ],
  },
  {
    title: "Orders",
    url: "/admin-dashboard/order",
    icon: ClipboardList,
  },
  {
    title: "Payments",
    url: "/admin-dashboard/payments",
    icon: Wallet,
  },
  {
    title: "Customers",
    url: "/admin-dashboard/customers",
    icon: Users,
  },
  {
    // Create/edit happen in a modal on this page.
    title: "Offer & Discounts",
    url: "/admin-dashboard/offers",
    icon: Tags,
  },
  {
    // Create/edit happen in a modal on this page.
    title: "Promotions",
    url: "/admin-dashboard/promo",
    icon: Megaphone,
  },
  {
    title: "Utilities",
    url: "#",
    icon: SlidersHorizontal,
    items: [
      { title: "Category", url: "/admin-dashboard/category" },
      { title: "Brand", url: "/admin-dashboard/brand" },
      { title: "Colors", url: "/admin-dashboard/colors" },
      { title: "Media", url: "/admin-dashboard/media" },
    ],
  },
];

// Super admin only: invite admins and manage invitations.
const teamNavItem = {
  title: "Team",
  url: "/admin-dashboard/team",
  icon: UserPlus,
};

// Inserts the Team link right after Customers (or at the end if missing).
const withTeamAfterCustomers = (items: typeof adminNav) => {
  const i = items.findIndex((item) => item.url === "/admin-dashboard/customers");
  return i === -1
    ? [...items, teamNavItem]
    : [...items.slice(0, i + 1), teamNavItem, ...items.slice(i + 1)];
};

const userNav = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Orders",
    url: "/dashboard/orders",
    icon: ClipboardList,
  },
  {
    title: "Payments",
    url: "/dashboard/payments",
    icon: Wallet,
  },
  {
    // The saved-items page lives in the shop (same as the header heart).
    title: "Favourites",
    url: "/wishlist",
    icon: Heart,
  },
];

export function AppSidebar({
  user,
  ...props
}: {
  user: { role: string; name: string; email: string; avatar: string };
} & React.ComponentProps<typeof Sidebar>) {
  const navItems = isSuperAdmin(user.role)
    ? withTeamAfterCustomers(adminNav)
    : isAdminRole(user.role)
      ? adminNav
      : userNav;
  const userData = {
    name: user.name,
    email: user.email,
    avatar: user.avatar,
  };

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={userData} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
