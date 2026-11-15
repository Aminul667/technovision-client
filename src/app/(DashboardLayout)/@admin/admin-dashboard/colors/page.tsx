export const dynamic = "force-dynamic";

import ColorFormDialog from "@/components/Pages/Dashboard/Admin/Color/ColorFormDialog";
import ColorTable from "@/components/Pages/Dashboard/Admin/Color/ColorTable";
import OpenModalButton from "@/components/Shared/UI/OpenModalButton";
import { colorService } from "@/services/color.service";

const DEFAULT_LIMIT = 10;

const ColorsPage = async ({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  // `create` / `edit` only control the modal — don't send them to the API as
  // filters.
  const params = Object.fromEntries(
    Object.entries(await searchParams).filter(
      ([key]) => key !== "create" && key !== "edit",
    ),
  );
  const limitParam = Array.isArray(params.limit) ? params.limit[0] : params.limit;
  const pageParam = Array.isArray(params.page) ? params.page[0] : params.page;
  const limit = Number(limitParam) || DEFAULT_LIMIT;
  const page = Number(pageParam) || 1;

  const { data, error } = await colorService.getColors({
    ...params,
    page: String(page),
    limit: String(limit),
  });

  if (error) {
    return <p className="text-destructive">{error.message}</p>;
  }

  const colors = data?.data ?? [];
  const meta = data?.meta;
  const total = meta?.total ?? colors.length;
  const totalPages = meta?.totalPages ?? Math.max(1, Math.ceil(total / limit));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Colours
          </h1>
          <p className="text-sm text-muted-foreground">
            Colours available when creating product variants
          </p>
        </div>
        <OpenModalButton params={{ create: "1" }}>Add Colour</OpenModalButton>
      </div>

      <ColorTable
        colors={colors}
        currentPage={page}
        totalPages={totalPages}
        total={total}
        limit={limit}
      />

      {/* Opened by ?create=1 or ?edit=<id> */}
      <ColorFormDialog colors={colors} />
    </div>
  );
};

export default ColorsPage;
