import { cartService } from "@/services/cart.service";
import CartPage from "@/components/Pages/Cart/CartPage";

const Cart = async () => {
  const { data, error } = await cartService.getCart();

  if (error) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        {error.message}
      </div>
    );
  }

  if (!data || data.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <p className="text-lg font-medium">Your cart is empty</p>
        <p className="text-sm mt-1">Add some products to get started</p>
      </div>
    );
  }

  return <CartPage cart={data} />;
};

export default Cart;
