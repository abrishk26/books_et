import { cn } from "@/lib/utils";

export function Logo({
  className,
  accentClassName = "text-brand",
}: {
  className?: string;
  accentClassName?: string;
}) {
  return (
    <span className={cn("font-bold tracking-[-0.04em]", className)}>
      books<span className={accentClassName}>.et</span>
    </span>
  );
}
