export const dynamic = "force-dynamic";

import OfferFormDialog from "@/components/Pages/Dashboard/Admin/Offer/OfferFormDialog";
import OfferStats from "@/components/Pages/Dashboard/Admin/Offer/OfferStats";
import OfferTable from "@/components/Pages/Dashboard/Admin/Offer/OfferTable";
import OpenModalButton from "@/components/Shared/UI/OpenModalButton";
import { offerService } from "@/services/offer.service";

const AdminOfferPage = async () => {
  const [{ data, error }, statsRes] = await Promise.all([
    offerService.getOffers(),
    offerService.getOfferStats(),
  ]);

  // Check the error before touching `data` — it's null when the request fails.
  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const offers = data.data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            All Offers
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage all of your offers
          </p>
        </div>
        <OpenModalButton params={{ create: "1" }}>Create Offer</OpenModalButton>
      </div>

      {statsRes.data && <OfferStats stats={statsRes.data} />}

      <OfferTable offers={offers} />

      {/* Opened by ?create=1 or ?edit=<id> */}
      <OfferFormDialog offers={offers} />
    </div>
  );
};

export default AdminOfferPage;
