const Box = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded-xl bg-muted ${className}`} />
);

const Card = ({ className = "" }: { className?: string }) => (
  <div
    className={`rounded-2xl border border-border bg-card p-5 shadow-sm ${className}`}
  >
    <div className="space-y-3">
      <Box className="h-4 w-1/3" />
      <Box className="h-8 w-2/3" />
      <Box className="h-3 w-1/2" />
    </div>
  </div>
);

const AdminDashboardLoading = () => {
  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div className="overflow-hidden rounded-2xl border border-border bg-linear-to-r from-primary/5 via-background to-success/5">
        <div className="flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7">
          <div className="flex items-center gap-3">
            <Box className="h-11 w-11" />
            <div className="space-y-2">
              <Box className="h-7 w-56" />
              <Box className="h-4 w-40" />
            </div>
          </div>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <Box className="h-10 w-44" />
            <div className="flex items-center gap-3">
              <Box className="h-14 w-32" />
              <Box className="h-14 w-28" />
            </div>
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} />
        ))}
      </div>

      {/* Sales trend + status */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:col-span-2">
          <Box className="h-5 w-32" />
          <Box className="mt-2 h-3 w-48" />
          <Box className="mt-5 h-72 w-full" />
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <Box className="h-5 w-28" />
          <Box className="mx-auto mt-6 h-44 w-44 rounded-full" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Box key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>

      {/* Secondary metrics strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} />
        ))}
      </div>

      {/* Recent orders + top products */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border bg-card p-5 shadow-sm"
          >
            <Box className="h-5 w-40" />
            <div className="mt-5 space-y-4">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="flex items-center gap-3">
                  <Box className="h-12 w-12 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Box className="h-3 w-3/4" />
                    <Box className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboardLoading;