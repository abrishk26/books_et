import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, TriangleAlert } from "lucide-react";
import { $fetch } from "@/lib/api";
import { BookCard } from "./book-card";
import { BookCardSkeleton } from "./skeletons/book-card-skeleton";

const ARRIVALS_COUNT = 6;
const grid = "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-6";

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div
      role="status"
      className="flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-hairline px-6 py-10 text-center"
    >
      <TriangleAlert aria-hidden="true" className="size-5 text-moss" />
      <h3 className="text-base font-medium">{title}</h3>
      <p className="text-sm text-moss">{text}</p>
    </div>
  );
}

async function ArrivalsGrid() {
  await connection();

  const { data, error } = await $fetch("@get/api/books", {
    query: { page: 1, page_size: ARRIVALS_COUNT },
  });

  if (!data) {
    console.error("new arrivals failed", error?.error.message);
    return <Message title="Couldn’t load new arrivals" text="Refresh the page to try again." />;
  }

  if (data.data.length === 0) {
    return <Message title="No books yet" text="New titles will show up here." />;
  }

  return (
    <div className={grid}>
      {data.data.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export function NewArrivals() {
  return (
    <section
      id="new-arrivals"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20"
    >
      <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-brand uppercase">
            Recently added
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">New arrivals</h2>
        </div>
        <Link
          href="/catalog"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-sm pb-1 text-sm font-medium text-moss transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          View all books
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <Suspense
        fallback={
          <div role="status" aria-label="Loading books" className={grid}>
            {Array.from({ length: ARRIVALS_COUNT }, (_, i) => (
              <BookCardSkeleton key={i} />
            ))}
          </div>
        }
      >
        <ArrivalsGrid />
      </Suspense>
    </section>
  );
}
