import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "pressable inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-medium transition-[colors,transform,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        default:
          "bg-bg-charcoal text-bg-cream shadow-warm hover:bg-limoo hover:shadow-lift",
        accent:
          "bg-sumac text-bg-cream shadow-warm hover:bg-sumac/90 hover:shadow-lift",
        soft: "bg-muted text-bg-charcoal hover:bg-apricot/35",
        outline:
          "border border-border/70 bg-transparent text-bg-charcoal hover:border-saffron/50 hover:bg-peach/40",
        ghost: "text-limoo hover:bg-saffron/15 hover:text-bg-charcoal",
        danger: "bg-sumac/15 text-sumac hover:bg-sumac/25",
      },
      size: {
        default: "min-h-[var(--touch)] min-w-[var(--touch)] px-4",
        sm: "min-h-[var(--touch)] min-w-[var(--touch)] px-3 text-xs",
        lg: "min-h-12 min-w-[var(--touch)] px-5",
        icon: "h-[var(--touch)] w-[var(--touch)] min-h-[var(--touch)] min-w-[var(--touch)]",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
