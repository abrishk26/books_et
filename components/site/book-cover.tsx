import Image from "next/image";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

// The parent decides the size (via className); the image fills it.
export function BookCover({
  src,
  alt,
  sizes,
  eager,
  className,
}: {
  src: string | null;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-md bg-hairline", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          className="object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center text-moss">
          <BookOpen aria-hidden="true" className="size-6" />
        </div>
      )}
      {/* spine shadow */}
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.75 bg-black/20" />
    </div>
  );
}
