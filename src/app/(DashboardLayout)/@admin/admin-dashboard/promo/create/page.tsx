import { redirect } from "next/navigation";

// Creating a promo now happens in a modal on the promos list.
// Kept so old links and bookmarks still work.
const AdminCreatePromoPage = () => {
  redirect("/admin-dashboard/promo?create=1");
};

export default AdminCreatePromoPage;
