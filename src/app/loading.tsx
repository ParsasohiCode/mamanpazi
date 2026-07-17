export default function Loading() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center"
      role="status"
      aria-label="Loading"
    >
      <div className="h-10 w-10 rounded-full border-2 border-saffron/30 border-t-saffron animate-spin" />
    </div>
  );
}
