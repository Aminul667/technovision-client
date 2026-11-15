import { redirect } from "next/navigation";

// Editing an offer now happens in a modal on the offers list.
// Kept so old links and bookmarks still work.
const EditOfferPage = async ({
  params,
}: {
  params: Promise<{ offerId: string }>;
}) => {
  const { offerId } = await params;
  redirect(`/admin-dashboard/offers?edit=${encodeURIComponent(offerId)}`);
};

export default EditOfferPage;
