import ActionMenu from "@/components/Shared/UI/ActionMenu";
import { TVariantProps } from "@/types";
import { BookmarkX, Copy, Eye, Pencil, Tag, Trash2 } from "lucide-react";
import VariantStatusToggle from "./VariantStatusToggle";

const VariantCard = ({
  variant,
  index,
  startIndex,
  viewHref,
  onAssignOffer,
  onUnassignOffer,
  editHref,
  onDuplicate,
  isDuplicating,
  onDelete,
}: {
  variant: TVariantProps;
  index: number;
  startIndex: number;
  viewHref: string;
  onAssignOffer: () => void;
  onUnassignOffer: () => void;
  editHref: string;
  onDuplicate: () => void;
  isDuplicating: boolean;
  onDelete: () => void;
}) => (
  <div className="p-4 border border-border rounded-lg mb-4 hover:shadow-md transition-shadow">
    <div className="flex gap-4 mb-4">
      <img
        src={variant.images?.[0] || "/placeholder.svg"}
        alt={variant.model}
        className="w-16 h-16 rounded object-cover border border-border"
      />
      <div className="flex-1">
        <p className="text-xs text-muted-foreground font-semibold">
          #ID {startIndex + index + 1}
        </p>
        <p className="text-xs font-mono text-foreground">{variant.displayId}</p>
        <h3 className="font-medium text-sm text-foreground line-clamp-2">
          {variant.model}
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5">{variant.sku}</p>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-border">
      <div>
        <p className="text-xs text-muted-foreground font-semibold">Price</p>
        {variant.discountedPrice != null ? (
          <div>
            <span className="text-sm font-semibold text-foreground">
              £{variant.discountedPrice.toFixed(2)}
            </span>
            <span className="ml-1 text-muted-foreground line-through text-xs">
              £{variant.price.toFixed(2)}
            </span>
          </div>
        ) : (
          <p className="text-sm font-semibold text-foreground">
            ${variant.price.toFixed(2)}
          </p>
        )}
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-semibold">Stock</p>
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
          {variant.stock}
        </span>
      </div>
      {variant.offer && (
        <div className="col-span-2">
          <p className="text-xs text-muted-foreground font-semibold">Offer</p>
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
            <Tag className="w-3 h-3" />
            {variant.offer.name}
            {" "}
            ({variant.offer.type === "PERCENTAGE"
              ? `${variant.offer.value}%`
              : `£${variant.offer.value.toFixed(2)}`})
          </span>
        </div>
      )}
      {(variant.colorName || variant.colorCode) && (
        <div>
          <p className="text-xs text-muted-foreground font-semibold">Color</p>
          <div className="flex items-center gap-2">
            {variant.colorCode && (
              <span
                className="inline-block size-4 rounded-full border border-border"
                style={{ backgroundColor: variant.colorCode }}
              />
            )}
            <p className="text-sm text-muted-foreground">
              {variant.colorName ?? variant.colorCode}
            </p>
          </div>
        </div>
      )}
      {variant.storage && (
        <div>
          <p className="text-xs text-muted-foreground font-semibold">Storage</p>
          <p className="text-sm text-muted-foreground">{variant.storage}</p>
        </div>
      )}
    </div>

    <div className="flex items-center justify-between">
      <VariantStatusToggle variantId={variant.id} isActive={variant.isActive} />
      <ActionMenu
        actions={[
          {
            icon: Eye,
            label: "View Variant",
            color: "text-primary",
            href: viewHref,
          },
          {
            icon: Tag,
            label: "Assign Offer",
            color: "text-success",
            onClick: onAssignOffer,
          },
          ...(variant.offer
            ? [
                {
                  icon: BookmarkX,
                  label: "Unassign Offer",
                  color: "text-warning",
                  onClick: onUnassignOffer,
                },
              ]
            : []),
          {
            icon: Pencil,
            label: "Edit Variant",
            color: "text-primary",
            href: editHref,
          },
          {
            icon: Copy,
            label: isDuplicating ? "Duplicating..." : "Duplicate Variant",
            color: "text-primary",
            onClick: onDuplicate,
          },
          {
            icon: Trash2,
            label: "Delete Variant",
            color: "text-destructive",
            onClick: onDelete,
          },
        ]}
      />
    </div>
  </div>
);

export default VariantCard;