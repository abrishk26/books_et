import Link from "next/link";
import type { BookCard } from "@/lib/api/modules/catalog";
import type { BookCondition } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { BookCover } from "./book-cover";

const conditionLabels: Record<BookCondition, string> = {
  new: "New",
  slightly_used: "Slightly used",
  used: "Used",
};

export function BookCard({ book }: { book: BookCard }) {
  return (
    // TODO: change the href if your book detail route is not /catalog/[id]
    <Link
      href={`/catalog/${book.id}`}
      className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      {/* alt is empty because the title below already names the book */}
      <BookCover
        src={book.cover_url}
        alt=""
        sizes="(min-width: 1024px) 176px, (min-width: 640px) 30vw, 45vw"
        className="aspect-2/3 w-full shadow-sm"
      />
      <h3 className="mt-3 line-clamp-2 text-sm leading-snug font-medium group-hover:text-brand">
        {book.title}
      </h3>
      <p className="mt-0.5 line-clamp-1 text-xs text-moss">{book.author}</p>
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold tabular-nums">{formatPrice(book.price_cents)}</span>
        <span className="rounded-full bg-sage px-2 py-0.5 text-[11px] text-moss">
          {conditionLabels[book.condition]}
        </span>
      </div>
    </Link>
  );
}
