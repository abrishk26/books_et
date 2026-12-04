import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function KpiCardSkeleton() {
  return (
    <Card className="gap-2.5 rounded-xl border border-border/60 py-3 shadow-none">
      <CardContent className="flex flex-col gap-2.5 px-3">
        <div className="flex items-center gap-2">
          <Skeleton className="size-6 rounded-lg" />
          <Skeleton className="h-4 w-24" />
        </div>
        <div className="grid grid-cols-2">
          <div>
            <Skeleton className="h-6 w-14" />
            <Skeleton className="mt-1 h-3 w-8" />
          </div>
          <div className="border-l border-border/60 pl-3">
            <Skeleton className="h-6 w-10" />
            <Skeleton className="mt-1 h-3 w-14" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
