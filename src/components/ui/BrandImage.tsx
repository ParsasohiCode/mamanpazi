import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/** next/image wrapper — SVG + data URLs skip the optimizer. */
export function BrandImage({
  src,
  unoptimized,
  className,
  fill,
  ...props
}: ImageProps) {
  const isSvg = typeof src === "string" && src.endsWith(".svg");
  const isData =
    typeof src === "string" &&
    (src.startsWith("data:") || src.startsWith("blob:"));
  return (
    <Image
      src={src}
      fill={fill}
      unoptimized={unoptimized ?? (isSvg || isData)}
      className={cn(!fill && "block h-auto max-w-full", className)}
      {...props}
    />
  );
}
