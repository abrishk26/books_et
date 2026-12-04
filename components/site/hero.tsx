import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Hero({ deck }: { deck: ReactNode }) {
  return (
    <section className="px-4 pt-6 sm:px-6 sm:pt-10">
      <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[1.1fr_.9fr] md:gap-10">
        <div className="px-2 py-4 sm:px-6 md:py-10 lg:px-10">
          <h1 className="mt-5 max-w-[12ch] text-5xl leading-[0.98] font-extrabold tracking-tighter sm:text-6xl lg:text-7xl">
            Find your next{" "}
            <span className="box-decoration-clone bg-[linear-gradient(transparent_60%,var(--color-sun)_60%,var(--color-sun)_92%,transparent_92%)]">
              great read
            </span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-moss sm:text-base">
            Novels, poetry, and history from authors near and far, delivered across Ethiopia.
          </p>

          <Link
            href="/catalog"
            className="mt-5 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            Browse the full catalog
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(closest-side,var(--color-sage),transparent)]"
          />
          <div className="relative p-4 sm:p-6">{deck}</div>
        </div>
      </div>
    </section>
  );
}
