import { cartService } from "@/services/cart.service";
import { userService } from "@/services/user.service";
import CheckoutPage from "@/components/Pages/Checkout/CheckoutPage";
import { redirect } from "next/navigation";

const Checkout = async () => {
  const [{ data: cart, error: cartError }, { data: session }] = await Promise.all([
    cartService.getCart(),
    userService.getSession(),
  ]);

  if (cartError || !cart || cart.items.length === 0) {
    redirect("/cart");
  }

  const user = session?.user;

  return (
    <CheckoutPage
      cartTotal={cart.cartTotal}
      totalItems={cart.totalItems}
      customerName={user?.name ?? ""}
      customerEmail={user?.email ?? ""}
    />
  );
};

export default Checkout;
