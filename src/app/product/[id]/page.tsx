import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProducts } from "@/data/products";
import ProductDetailsClient from "@/components/wahed/ProductDetailsClient";
import JsonLd from "@/components/wahed/JsonLd";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = allProducts.find((p) => p.id === Number(id));

  if (!product) return { title: "المنتج غير موجود" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | وحد الله`,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const productId = Number(id);
  const product = allProducts.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  // Recommended: same category, exclude current
  const recommended = allProducts
    .filter((p) => p.id !== productId && p.category === product.category)
    .slice(0, 4);

  const fallbackRecommended = allProducts
    .filter((p) => p.id !== productId)
    .slice(0, 4);

  const recommendedProducts = recommended.length >= 2 ? recommended : fallbackRecommended;

  // Structured Data (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.images.map(img => `https://wahidalla.com${img}`),
    "description": product.description,
    "sku": `WA-${product.id}`,
    "brand": {
      "@type": "Brand",
      "name": "وحد الله"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://wahidalla.com/product/${product.id}`,
      "priceCurrency": "EGP",
      "price": product.priceNumeric,
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviewCount
    }
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProductDetailsClient 
        product={product} 
        recommendedProducts={recommendedProducts} 
      />
    </>
  );
}
