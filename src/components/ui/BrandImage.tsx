import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/** next/image wrapper — local SVG placeholders skip the optimizer. */
export function BrandImage({
  src,
  unoptimized,
  className,
  fill,
  ...props
}: ImageProps) {
  const isSvg = typeof src === "string" && src.endsWith(".svg");
  return (
    <Image
      src={src}
      fill={fill}
      unoptimized={unoptimized ?? isSvg}
      className={cn(!fill && "block h-auto max-w-full", className)}
      {...props}
    />
  );
}
