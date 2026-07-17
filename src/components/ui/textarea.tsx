import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-[96px] w-full rounded-lg border border-border/70 bg-bg-cream px-3 py-2 text-sm text-bg-charcoal outline-none transition-[border,box-shadow] placeholder:text-limoo/40 focus:border-saffron focus:ring-2 focus:ring-saffron/20",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
