import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";
import { asset } from "../../lib/asset";

const ReviewsLoader = dynamic(
  () => import("../../components/ReviewsLoader"),
  {
    loading: () => <p className="reviews-loading">Loading reviews…</p>,
  },
);

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "This product is not available in the ShipYard catalog.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="page-shell detail-shell">
      <Link className="back-link" href="/">
        <span aria-hidden="true">←</span> Back to all products
      </Link>
      <article className="product-detail">
        <div className="detail-art" style={{ backgroundColor: product.color }}>
          <Image
            className="detail-image"
            src={asset(product.image)}
            alt={`${product.name} product illustration`}
            width={900}
            height={675}
            sizes="(max-width: 700px) calc(100vw - 32px), 50vw"
            priority
          />
        </div>
        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <p className="detail-price">${product.price}</p>
          <p className="detail-description">{product.description}</p>
          <Link className="primary-link" href="/">
            Continue browsing
          </Link>
        </div>
      </article>
      <ReviewsLoader productName={product.name} rating={product.rating} />
    </main>
  );
}
