export const dynamic = "force-dynamic";

import PromoFormDialog from "@/components/Pages/Dashboard/Admin/Promo/PromoFormDialog";
import PromoStats from "@/components/Pages/Dashboard/Admin/Promo/PromoStats";
import PromoTable from "@/components/Pages/Dashboard/Admin/Promo/PromoTable";
import OpenModalButton from "@/components/Shared/UI/OpenModalButton";
import { promoService } from "@/services/promo.service";
import { TPromoProps } from "@/types";

const AdminPromoPage = async () => {
  const [{ data, error }, statsRes] = await Promise.all([
    promoService.getPromos(),
    promoService.getPromoStats(),
  ]);

  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const promos: TPromoProps[] = data.data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            All Promos
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage all of your promotional adverts
          </p>
        </div>
        <OpenModalButton params={{ create: "1" }}>Create Promo</OpenModalButton>
      </div>

      {statsRes.data && <PromoStats stats={statsRes.data} />}

      <PromoTable promos={promos} />

      {/* Opened by ?create=1 or ?edit=<id> */}
      <PromoFormDialog promos={promos} />
    </div>
  );
};

export default AdminPromoPage;
