import OfferFormDialog from "@/components/Pages/Dashboard/Admin/Offer/OfferFormDialog";
import OfferDetail from "@/components/Pages/Dashboard/Admin/Offer/OfferDetail";
import { offerService } from "@/services/offer.service";

const AdminSingleOfferPage = async ({
  params,
}: {
  params: Promise<{ offerId: string }>;
}) => {
  const { offerId } = await params;

  const { data, error } = await offerService.getOffer(offerId);

  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const offer = data.data;

  return (
    <div>
      <div className="border-b border-border bg-muted/50 rounded-md mb-10">
        <div className="mx-auto max-w-2xl px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary"></div>
            <h1 className="text-3xl font-bold text-foreground">
              Offer Details
            </h1>
          </div>
          <p className="text-muted-foreground">View and manage this offer</p>
        </div>
      </div>
      <OfferDetail offer={offer} />
      {/* Edit opens as a modal via ?edit=<id> */}
      <OfferFormDialog offers={[offer]} />
    </div>
  );
};

export default AdminSingleOfferPage;