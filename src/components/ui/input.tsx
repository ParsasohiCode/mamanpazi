import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "min-h-[var(--touch)] w-full rounded-lg border border-border/70 bg-bg-cream px-3 text-base text-bg-charcoal outline-none transition-[border,box-shadow] placeholder:text-limoo/40 focus:border-saffron focus:ring-2 focus:ring-saffron/20",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
