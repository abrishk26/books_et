import { Suspense, type ReactNode } from "react";
import { connection } from "next/server";
import { $fetch } from "@/lib/api";
import { BookCard } from "@/lib/api";
import { cn } from "@/lib/utils";
import { BookCover } from "./book-cover";

const deckFrame = "relative mx-auto h-72 w-full max-w-sm";
const coverShadow = "absolute shadow-lg shadow-ink/15";

// Slot 0 is the centered cover on top; 1 and 2 tilt out to the sides.
const slots = [
  "top-0 left-1/2 z-10 h-60 w-44 -translate-x-1/2",
  "top-6 left-0 h-56 w-40 -rotate-6",
  "top-6 right-0 h-56 w-40 rotate-6",
];

// Colors for the placeholder covers, one per slot (centered one first).
const fallbackTones = [
  { bg: "bg-brand", bar: "bg-white/70" },
  { bg: "bg-moss", bar: "bg-white/70" },
  { bg: "bg-sun", bar: "bg-ink/50" },
];

// Prefer books that have covers, so the deck doesn't show empty placeholders.
function pickHeroBooks(books: BookCard[]) {
  const withCovers = books.filter((b) => b.cover_url);
  return (withCovers.length >= 2 ? withCovers : books).slice(0, 3);
}

// Decorative stand-in for a missing book: a plain colored cover with two title lines.
function FallbackCover({
  tone,
  className,
}: {
  tone: (typeof fallbackTones)[number];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative overflow-hidden rounded-md", tone.bg, className)}
    >
      <span className="absolute inset-y-0 left-0 w-0.75 bg-black/20" />
      <span className={cn("absolute top-[14%] left-4 h-1.5 w-3/5 rounded-full", tone.bar)} />
      <span
        className={cn(
          "absolute top-[calc(14%+0.875rem)] left-4 h-1.5 w-2/5 rounded-full opacity-70",
          tone.bar,
        )}
      />
    </div>
  );
}

function DeckMessage({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="flex h-72 items-center justify-center text-center text-sm text-moss"
    >
      {children}
    </div>
  );
}

function DeckSkeleton() {
  return (
    <div aria-hidden="true" className={cn(deckFrame, "animate-pulse motion-reduce:animate-none")}>
      {slots.map((slot) => (
        <div key={slot} className={cn("absolute rounded-md bg-hairline", slot)} />
      ))}
    </div>
  );
}

async function FeaturedDeck() {
  await connection();

  const { data, error } = await $fetch("@get/api/books/featured");
  if (!data) {
    console.error("featured books failed", error?.error.message);
    return <DeckMessage>Couldn&rsquo;t load covers.</DeckMessage>;
  }

  const books = pickHeroBooks(data);

  // Always render all three slots: real books first, placeholder covers for the rest.
  return (
    <div className={deckFrame}>
      {slots.map((slot, i) => {
        const book = books[i];
        return book ? (
          <BookCover
            key={book.id}
            src={book.cover_url}
            alt={`Cover of ${book.title}`}
            sizes="176px"
            eager={i === 0}
            className={cn(coverShadow, slot)}
          />
        ) : (
          <FallbackCover
            key={`fallback-${i}`}
            tone={fallbackTones[i]}
            className={cn(coverShadow, slot)}
          />
        );
      })}
    </div>
  );
}

export function HeroDeck() {
  return (
    <Suspense fallback={<DeckSkeleton />}>
      <FeaturedDeck />
    </Suspense>
  );
}
