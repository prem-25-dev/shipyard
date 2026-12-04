import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export const dynamicParams = false;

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
        <div
          className="detail-art"
          style={{ backgroundColor: product.color }}
          aria-hidden="true"
        >
          <span>{product.emoji}</span>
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
    </main>
  );
}
