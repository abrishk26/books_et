import { connection } from "next/server";
import { Book } from "lucide-react";
import { $fetch } from "@/lib/api";
import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const TITLE = "Books in catalog";

export async function CatalogCard() {
  await connection();

  const { data, error } = await $fetch("@get/api/admin/stats/catalog");

  if (!data) {
    console.error("catalog stats failed", error?.error.message);
    return <KpiCardError title={TITLE} labels={["Total", "This month"]} />;
  }

  return (
    <KpiCard
      title={TITLE}
      icon={<Book />}
      total={data.total}
      addedThisMonth={data.added_this_month}
    />
  );
}

export function KpiCard({
  title,
  icon,
  total,
  addedThisMonth,
}: {
  title: string;
  icon: ReactNode;
  total: number;
  addedThisMonth: number;
}) {
  const grew = addedThisMonth > 0;

  return (
    <Card className="gap-2.5 rounded-xl border border-border/60 py-3 shadow-none">
      <CardContent className="flex flex-col gap-2.5 px-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground [&_svg]:size-4"
          >
            {icon}
          </span>
          <span className="truncate text-sm text-muted-foreground">{title}</span>
        </div>

        <div className="grid grid-cols-2">
          <div className="min-w-0">
            <div className="pl-1 truncate text-2xl font-medium leading-none tabular-nums">
              {total.toLocaleString()}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">Total</div>
          </div>

          <div className="min-w-0 border-l border-border/60 pl-3">
            <div
              className={cn(
                "truncate text-2xl font-medium leading-none tabular-nums",
                grew ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground",
              )}
            >
              {grew ? "+" : ""}
              {addedThisMonth.toLocaleString()}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">This month</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function KpiCardError({ title, labels }: { title: string; labels: [string, string] }) {
  return (
    <Card className="gap-2.5 rounded-xl border border-border/60 py-3 shadow-none">
      <CardContent className="flex flex-col gap-2.5 px-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-destructive/10 text-destructive [&_svg]:size-4"
          >
            <TriangleAlert />
          </span>
          <span className="truncate text-sm text-muted-foreground">{title}</span>
        </div>

        <div className="grid grid-cols-2" aria-hidden="true">
          <div className="min-w-0">
            <div className="text-2xl font-medium leading-none text-muted-foreground">&mdash;</div>
            <div className="mt-1 text-xs text-muted-foreground">{labels[0]}</div>
          </div>
          <div className="min-w-0 border-l border-border/60 pl-3">
            <div className="text-2xl font-medium leading-none text-muted-foreground">&mdash;</div>
            <div className="mt-1 text-xs text-muted-foreground">{labels[1]}</div>
          </div>
        </div>

        <span className="sr-only" role="status">
          {title}: unable to load
        </span>
      </CardContent>
    </Card>
  );
}
