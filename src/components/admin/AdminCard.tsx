import { cn } from "@/lib/utils";

type AdminCardProps = {
  children: React.ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
};

/** Elevated shadow box used across the admin UI. */
export function AdminCard({
  children,
  className,
  padding = "md",
}: AdminCardProps) {
  const pad =
    padding === "sm" ? "p-3" : padding === "lg" ? "p-6 md:p-7" : "p-4 md:p-5";

  return (
    <div
      className={cn(
        "rounded-2xl border border-border/30 bg-bg-cream shadow-warm",
        pad,
        className,
      )}
    >
      {children}
    </div>
  );
}

export function AdminPageHeader({
  title,
  subtitle,
  actions,
  dir,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  dir: "ltr" | "rtl";
}) {
  return (
    <header
      className={cn(
        "mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        dir === "rtl" && "sm:flex-row-reverse",
      )}
    >
      <div className={dir === "rtl" ? "text-right" : "text-left"}>
        <h1 className="font-display text-3xl text-bg-charcoal md:text-[2rem]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1.5 max-w-xl text-sm text-limoo/65">{subtitle}</p>
        ) : null}
      </div>
      {actions ? (
        <div
          className={cn(
            "flex flex-wrap items-center gap-2",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          {actions}
        </div>
      ) : null}
    </header>
  );
}
