import { redirect } from "next/navigation";

// Editing a promo now happens in a modal on the promos list.
// Kept so old links and bookmarks still work.
const AdminEditPromoPage = async ({
  params,
}: {
  params: Promise<{ promoId: string }>;
}) => {
  const { promoId } = await params;
  redirect(`/admin-dashboard/promo?edit=${encodeURIComponent(promoId)}`);
};

export default AdminEditPromoPage;
