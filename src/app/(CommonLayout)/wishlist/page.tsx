import { wishlistService } from "@/services/wishlist.service";
import WishlistPage from "@/components/Pages/Wishlist/WishlistPage";

const Wishlist = async () => {
  const { data, error } = await wishlistService.getWishlist();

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
        <p className="text-lg font-medium">Your wishlist is empty</p>
        <p className="text-sm mt-1">Save products you love to find them here later</p>
      </div>
    );
  }

  return <WishlistPage wishlist={data} />;
};

export default Wishlist;