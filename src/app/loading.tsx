export default function Loading() {
  return (
    <div
      className="flex min-h-[55vh] flex-col items-center justify-center gap-5 px-6"
      role="status"
      aria-label="Loading"
    >
      <div className="relative h-12 w-12">
        <span className="absolute inset-0 rounded-full border-2 border-saffron/25" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-saffron border-r-saffron/50" />
      </div>
      <div className="h-1.5 w-36 overflow-hidden rounded-full bg-limoo/15">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-saffron" />
      </div>
    </div>
  );
}
