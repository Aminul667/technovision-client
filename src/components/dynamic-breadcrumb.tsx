"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const SEGMENT_LABELS: Record<string, string> = {
  "admin-dashboard": "Dashboard",
  products: "All Products",
  "add-product": "Add Product",
  category: "Category",
  brand: "Brand",
  colors: "Colors",
  offers: "All Offers",
  order: "All Orders",
  variants: "Variants",
  new: "New",
  edit: "Edit",
};

function isUUID(segment: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    segment
  );
}

function getUUIDLabel(segments: string[], index: number): string | null {
  const prev = segments[index - 1];
  // If UUID follows a slug (which follows "products"), hide UUID from breadcrumb
  if (index >= 2 && segments[index - 2] === "products") return null;
  if (prev === "products") return "Product";
  if (prev === "offers") return "Offer";
  if (prev === "order") return "Order";
  if (prev === "variants") return "Variant";
  if (prev === "promo") return "Promo";
  return segments[index].substring(0, 8) + "...";
}

function formatSegment(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function DynamicBreadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const items = segments
    .map((segment, index) => {
      const href = "/" + segments.slice(0, index + 1).join("/");
      const decoded = decodeURIComponent(segment);

      let label: string | null;
      if (isUUID(decoded)) {
        label = getUUIDLabel(segments, index);
      } else {
        label = SEGMENT_LABELS[decoded] ?? formatSegment(decoded);
      }

      if (label === null) return null;

      return { href, label, isLast: index === segments.length - 1 };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <Breadcrumb className="hidden md:block">
      <BreadcrumbList>
        {items.map((item, index) => (
          <Fragment key={item.href}>
            {index > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem>
              {item.isLast ? (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link href={item.href}>{item.label}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
