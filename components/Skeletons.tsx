export function PropertyCardSkeleton() {
  return (
    <div className="card flex flex-col">
      <div className="skeleton aspect-[4/3] w-full rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <div className="skeleton h-5 w-3/4 rounded-md" />
        <div className="skeleton h-4 w-1/2 rounded-md" />
        <div className="mt-2 flex gap-3 border-t border-line/80 pt-3">
          <div className="skeleton h-4 w-12 rounded" />
          <div className="skeleton h-4 w-12 rounded" />
          <div className="skeleton h-4 w-16 rounded" />
        </div>
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <PropertyCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ListRowSkeleton() {
  return (
    <div className="card flex flex-col gap-4 p-3 sm:flex-row">
      <div className="skeleton h-44 w-full rounded-xl sm:h-auto sm:w-64" />
      <div className="flex flex-1 flex-col justify-between gap-3 p-1">
        <div className="skeleton h-5 w-2/3 rounded-md" />
        <div className="skeleton h-4 w-1/3 rounded-md" />
        <div className="skeleton h-6 w-24 rounded-md" />
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="container-page pt-6">
      <div className="skeleton h-72 w-full rounded-3xl" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="skeleton h-8 w-1/2 rounded-md" />
          <div className="skeleton h-4 w-1/3 rounded-md" />
          <div className="skeleton h-32 w-full rounded-xl" />
        </div>
        <div className="skeleton h-80 w-full rounded-2xl" />
      </div>
    </div>
  );
}
