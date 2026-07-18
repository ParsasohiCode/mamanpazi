import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Auth / narrow forms */
  narrow?: boolean;
};

/** Mobile-first page shell: 100% width, max 1200px, fluid gutters, header clearance. */
export function StorefrontPage({ children, className, narrow }: Props) {
  return (
    <div
      className={cn(narrow ? "mf-container-narrow" : "mf-page", className)}
    >
      {children}
    </div>
  );
}
