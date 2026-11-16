export const dynamic = "force-dynamic";

import Navbar from "@/components/Shared/Navbar/Navbar";
import Footer from "@/components/Shared/Footer/Footer";
import { userService } from "@/services/user.service";
import { cartService } from "@/services/cart.service";
import { wishlistService } from "@/services/wishlist.service";
import { WishlistProvider } from "@/components/Providers/WishlistProvider";
import ShoppingAssistant from "@/components/Shared/Assistant/ShoppingAssistant";

const CommonLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const [{ data }, { data: cart }, { data: wishlist }, { data: wishlistIds }] =
    await Promise.all([
      userService.getSession(),
      cartService.getCart(),
      wishlistService.getWishlist(),
      wishlistService.getWishlistIds(),
    ]);
  const { user } = data || {};

  return (
    <WishlistProvider initialIds={wishlistIds ?? []} isLoggedIn={!!user}>
      <Navbar
        user={user}
        cartItemCount={cart?.totalItems ?? 0}
        wishlistItemCount={wishlist?.totalItems ?? 0}
      />
      {children}
      <Footer />
      <ShoppingAssistant />
    </WishlistProvider>
  );
};

export default CommonLayout;
