"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type FloatingInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "placeholder"
> & {
  label: string;
  containerClassName?: string;
  /** Background behind the floating label (match the field surface). */
  labelBgClassName?: string;
};

/**
 * Material-style floating label: sits inside the field, rises to the border on focus/value.
 * Uses peer + :placeholder-shown so it works with react-hook-form uncontrolled inputs.
 */
export const FloatingInput = React.forwardRef<
  HTMLInputElement,
  FloatingInputProps
>(
  (
    {
      label,
      className,
      containerClassName,
      labelBgClassName = "bg-bg-cream",
      id,
      ...props
    },
    ref,
  ) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;

    return (
      <div className={cn("relative", containerClassName)}>
        <input
          ref={ref}
          id={inputId}
          placeholder=" "
          className={cn(
            "peer h-12 w-full rounded-xl border border-border/70 bg-bg-cream px-3.5 pt-4 pb-1.5 text-sm text-bg-charcoal outline-none transition-[border,box-shadow]",
            "focus:border-saffron focus:ring-2 focus:ring-saffron/25",
            "disabled:opacity-50",
            className,
          )}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "pointer-events-none absolute start-3.5 z-[1] px-1 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
            labelBgClassName,
            "top-1/2 -translate-y-1/2 text-sm text-limoo/50",
            "peer-focus:top-0 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-saffron",
            "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-saffron",
          )}
        >
          {label}
        </label>
      </div>
    );
  },
);
FloatingInput.displayName = "FloatingInput";

type FloatingTextareaProps = Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "placeholder"
> & {
  label: string;
  containerClassName?: string;
  labelBgClassName?: string;
};

export const FloatingTextarea = React.forwardRef<
  HTMLTextAreaElement,
  FloatingTextareaProps
>(
  (
    {
      label,
      className,
      containerClassName,
      labelBgClassName = "bg-bg-cream",
      id,
      ...props
    },
    ref,
  ) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;

    return (
      <div className={cn("relative", containerClassName)}>
        <textarea
          ref={ref}
          id={inputId}
          placeholder=" "
          className={cn(
            "peer min-h-[6.5rem] w-full resize-y rounded-xl border border-border/70 bg-bg-cream px-3.5 pt-5 pb-2.5 text-sm text-bg-charcoal outline-none transition-[border,box-shadow]",
            "focus:border-saffron focus:ring-2 focus:ring-saffron/25",
            className,
          )}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "pointer-events-none absolute start-3.5 z-[1] px-1 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
            labelBgClassName,
            "top-3.5 text-sm text-limoo/50",
            "peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-saffron",
            "peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:-translate-y-1/2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-medium peer-[:not(:placeholder-shown)]:text-saffron",
          )}
        >
          {label}
        </label>
      </div>
    );
  },
);
FloatingTextarea.displayName = "FloatingTextarea";
