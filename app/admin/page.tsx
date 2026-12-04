import { Suspense } from "react";
import { CatalogCard } from "@/components/admin/kpi/catalog-card";
import { KpiCardSkeleton } from "@/components/admin/skeletons/kpi-card-skeleton";

export default function AdminOverviewPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(210px,240px))]">
        <Suspense fallback={<KpiCardSkeleton />}>
          <CatalogCard />
        </Suspense>
      </div>
    </div>
  );
}
