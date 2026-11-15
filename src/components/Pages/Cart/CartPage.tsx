"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { TCart, TCartItem } from "@/types/cart.type";
import { CONDITION_LABELS } from "@/constants/productCondition";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import {
  updateCartItem,
  removeCartItem,
  clearCart,
} from "@/actions/cart.action";
import { toast } from "sonner";
import { formatGBP, VAT_INCLUDED_LABEL, vatIncludedIn } from "@/lib/vat";

const CartPage = ({ cart }: { cart: TCart }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleUpdateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity < 1) return;
    startTransition(async () => {
      const res = await updateCartItem(cartItemId, quantity);
      if (res.error) {
        toast.error(res.error.message);
        return;
      }
      router.refresh();
    });
  };

  const handleRemoveItem = (cartItemId: string) => {
    startTransition(async () => {
      await removeCartItem(cartItemId);
      router.refresh();
    });
  };

  const handleClearCart = () => {
    startTransition(async () => {
      await clearCart();
      router.refresh();
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-foreground">
          Shopping Cart ({cart.totalItems})
        </h1>
        <Button
          variant="outline"
          size="sm"
          className="text-destructive hover:text-destructive/80 hover:bg-destructive/5 cursor-pointer"
          disabled={isPending}
          onClick={handleClearCart}
        >
          <XCircle className="size-4 mr-1.5" />
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        {/* Cart Items */}
        <div className="space-y-4">
          {cart.items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              isPending={isPending}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemoveItem}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-8 h-fit">
          <Card className="py-0 overflow-hidden">
            <div className="px-6 py-4 border-b bg-muted/20">
              <h2 className="text-lg font-semibold text-foreground">
                Order Summary
              </h2>
            </div>
            <CardContent className="py-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Items ({cart.totalItems})
                </span>
                <span className="text-foreground font-medium">
                  £{cart.cartTotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{VAT_INCLUDED_LABEL}</span>
                <span>{formatGBP(vatIncludedIn(cart.cartTotal))}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-base font-semibold">
                <span className="text-foreground">Total</span>
                <span className="text-foreground">
                  {formatGBP(cart.cartTotal)}
                </span>
              </div>
              <Button
                asChild
                size="lg"
                className="w-full mt-2 bg-primary cursor-pointer"
              >
                <Link href="/checkout">
                  <ShoppingBag className="size-4 mr-1.5" />
                  Proceed to Checkout
                </Link>
              </Button>
              <Link
                href="/products"
                className="block text-center text-sm text-primary hover:underline mt-2"
              >
                Continue Shopping
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const CartItemRow = ({
  item,
  isPending,
  onUpdateQuantity,
  onRemove,
}: {
  item: TCartItem;
  isPending: boolean;
  onUpdateQuantity: (cartItemId: string, quantity: number) => void;
  onRemove: (cartItemId: string) => void;
}) => {
  const { variant } = item;
  const image = variant.images?.[0] ?? variant.product.thumbnail;
  const hasDiscount = item.discountedPrice !== null && item.discount > 0;

  return (
    <Card className="py-0 overflow-hidden">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Product Image */}
          <Link
            href={`/products/${variant.product.slug}/${variant.product.id}`}
            className="relative size-24 sm:size-28 shrink-0 rounded-lg overflow-hidden bg-muted/20"
          >
            {image ? (
              <Image
                src={image}
                alt={variant.product.title}
                fill
                className="object-contain p-2"
                sizes="112px"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground text-xs">
                No image
              </div>
            )}
          </Link>

          {/* Item Details */}
          <div className="flex-1 min-w-0">
            <Link
              href={`/products/${variant.product.slug}/${variant.product.id}`}
              className="text-sm sm:text-base font-medium text-foreground hover:text-primary line-clamp-2"
            >
              {variant.product.title}
            </Link>

            {/* Variant Info */}
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-xs text-muted-foreground">
              {(variant.colorName || variant.colorCode) && (
                <span className="flex items-center gap-1">
                  Colour:
                  {variant.colorCode && (
                    <span
                      className="inline-block size-3.5 rounded-full border border-border/50 shrink-0"
                      style={{ backgroundColor: variant.colorCode }}
                      title={variant.colorName ?? variant.colorCode}
                    />
                  )}
                  {variant.colorName && <span>{variant.colorName}</span>}
                </span>
              )}
              {variant.ram && <span>RAM: {variant.ram}</span>}
              {variant.storage && <span>Storage: {variant.storage}</span>}
              {variant.condition && (
                <span>
                  Condition: {CONDITION_LABELS[variant.condition] ?? variant.condition}
                </span>
              )}
            </div>

            {/* Price */}
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-base font-semibold text-foreground">
                £{(hasDiscount ? item.discountedPrice! : item.unitPrice).toLocaleString()}
              </span>
              {hasDiscount && (
                <span className="text-sm text-muted-foreground line-through">
                  £{item.unitPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Availability */}
            {!item.isAvailable && (
              <p className="mt-1 text-xs text-destructive font-medium">
                Currently unavailable
              </p>
            )}

            {/* Quantity Controls & Remove */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8 cursor-pointer"
                  disabled={isPending || item.quantity <= 1}
                  onClick={() =>
                    onUpdateQuantity(item.id, item.quantity - 1)
                  }
                >
                  <Minus className="size-3.5" />
                </Button>
                <span className="w-10 text-center text-sm font-medium text-foreground">
                  {item.quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8 cursor-pointer"
                  disabled={isPending}
                  onClick={() =>
                    onUpdateQuantity(item.id, item.quantity + 1)
                  }
                >
                  <Plus className="size-3.5" />
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-foreground">
                  £{item.lineTotal.toLocaleString()}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 text-destructive hover:text-destructive/80 hover:bg-destructive/5 cursor-pointer"
                  disabled={isPending}
                  onClick={() => onRemove(item.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CartPage;