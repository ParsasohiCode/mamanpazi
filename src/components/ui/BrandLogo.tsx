"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  /** Circle mark only (header / compact). */
  variant?: "mark" | "full";
  className?: string;
  size?: number;
  priority?: boolean;
  /** Set to false to render the image without a link wrapper. */
  href?: string | false;
  alt?: string;
};

/** Brand logo — enhanced mark or full lockup. */
export function BrandLogo({
  variant = "mark",
  className,
  size = 36,
  priority = false,
  href = "/",
  alt = "Mamanpaz",
}: Props) {
  const src =
    variant === "full"
      ? "/images/brand/logo.png"
      : "/images/brand/mark.png";

  const image = (
    <Image
      src={src}
      alt={alt}
      width={variant === "full" ? size * 2 : size}
      height={size}
      priority={priority}
      className={cn(
        "object-contain",
        variant === "mark" && "rounded-full",
        className,
      )}
      style={
        variant === "full"
          ? { width: size * 1.15, height: size }
          : { width: size, height: size }
      }
    />
  );

  if (href === false) return image;

  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-bg-cream"
      aria-label={alt}
    >
      {image}
    </Link>
  );
}
