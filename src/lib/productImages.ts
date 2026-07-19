/** Compress an image file to a JPEG data URL for browser-only product storage. */
export async function fileToProductDataUrl(
  file: File,
  options?: { maxEdge?: number; quality?: number },
): Promise<string> {
  const maxEdge = options?.maxEdge ?? 1200;
  const quality = options?.quality ?? 0.72;

  if (!file.type.startsWith("image/")) {
    throw new Error("not-image");
  }

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("canvas");
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  return canvas.toDataURL("image/jpeg", quality);
}

/** Normalize product image slots (primary + gallery) into up to 4 URLs. */
export function productImageSlots(
  image: string | undefined,
  images: string[] | undefined,
  max = 4,
): string[] {
  const fromGallery = (images ?? []).filter(Boolean);
  if (fromGallery.length > 0) {
    return [...fromGallery, ...Array(max).fill("")].slice(0, max);
  }
  if (image && !image.endsWith("placeholder.svg")) {
    return [image, ...Array(max - 1).fill("")];
  }
  return Array(max).fill("");
}

export function applyProductImageSlots(
  slots: string[],
  fallback = "/images/products/placeholder.svg",
): { image: string; images?: string[] } {
  const filled = slots.filter(Boolean).slice(0, 4);
  return {
    image: filled[0] ?? fallback,
    images: filled.length > 0 ? filled : undefined,
  };
}
