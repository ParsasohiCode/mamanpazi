import { cn } from "@/lib/utils";

type AdminCardProps = {
  children: React.ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
};

/** Warm peach→cream card — matches storefront shells. */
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
        "rounded-2xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)]",
        "bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_40%,white)_0%,color-mix(in_srgb,var(--bg-cream)_94%,white)_100%)]",
        "shadow-[0_10px_28px_-12px_color-mix(in_srgb,var(--limoo)_18%,transparent)]",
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
