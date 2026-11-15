export const dynamic = "force-dynamic";

import BrandFormDialog from "@/components/Pages/Dashboard/Admin/Brand/BrandFormDialog";
import BrandTable from "@/components/Pages/Dashboard/Admin/Brand/BrandTable";
import OpenModalButton from "@/components/Shared/UI/OpenModalButton";
import { brandService } from "@/services/brand.service";

const BrandPage = async () => {
  const { data, error } = await brandService.getBrands();

  // Check the error before touching `data` — it's null when the request fails.
  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const brands = data.data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Brands
          </h1>
          <p className="text-sm text-muted-foreground">
            Drag rows to change the order they appear in the shop
          </p>
        </div>
        <OpenModalButton params={{ create: "1" }}>Add Brand</OpenModalButton>
      </div>

      <BrandTable brands={brands} />

      {/* Opened by ?create=1 or ?edit=<id> */}
      <BrandFormDialog brands={brands} />
    </div>
  );
};

export default BrandPage;
