export function BookCardSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
      <div className="aspect-2/3 w-full rounded-md bg-hairline" />
      <div className="mt-3 h-3.5 w-11/12 rounded bg-hairline" />
      <div className="mt-2 h-3 w-1/2 rounded bg-hairline" />
      <div className="mt-3 flex justify-between">
        <div className="h-4 w-1/3 rounded bg-hairline" />
        <div className="h-4 w-1/4 rounded-full bg-hairline" />
      </div>
    </div>
  );
}
