import Image, { type ImageProps } from "next/image";

/** next/image wrapper — local SVG placeholders skip the optimizer. */
export function BrandImage({ src, unoptimized, ...props }: ImageProps) {
  const isSvg = typeof src === "string" && src.endsWith(".svg");
  return <Image src={src} unoptimized={unoptimized ?? isSvg} {...props} />;
}
