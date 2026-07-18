import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import { ProductBackLink } from "@/components/shop/ProductBackLink";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { products } = await import("@/lib/products");
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name.en,
    description: product.short.en,
    openGraph: {
      title: product.name.en,
      description: product.short.en,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mf-page max-lg:pt-[max(0.75rem,env(safe-area-inset-top))]">
      <ProductBackLink />
      <ProductDetailClient product={product} />
    </div>
  );
}
