import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tabular-nums",
  {
    variants: {
      variant: {
        default: "bg-muted text-limoo",
        saffron: "bg-saffron/20 text-limoo",
        success: "bg-pistachio/20 text-pistachio",
        warn: "bg-saffron/25 text-bg-charcoal",
        danger: "bg-sumac/15 text-sumac",
        charcoal: "bg-bg-charcoal text-bg-cream",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
