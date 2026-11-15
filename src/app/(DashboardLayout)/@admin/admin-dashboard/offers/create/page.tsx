import { redirect } from "next/navigation";

// Creating an offer now happens in a modal on the offers list.
// Kept so old links and bookmarks still work.
const CreateOfferPage = () => {
  redirect("/admin-dashboard/offers?create=1");
};

export default CreateOfferPage;
