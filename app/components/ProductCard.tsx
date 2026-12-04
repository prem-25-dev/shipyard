import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div
        className="product-art"
        style={{ backgroundColor: product.color }}
        aria-hidden="true"
      >
        <span>{product.emoji}</span>
      </div>
      <div className="product-info">
        <div className="product-meta">
          <span>{product.category}</span>
          <span>${product.price}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.tagline}</p>
        <span className="card-link">Explore product <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}
