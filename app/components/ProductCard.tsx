import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";
import { asset } from "../lib/asset";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${product.id}`}>
      <div className="product-art" style={{ backgroundColor: product.color }}>
        <Image
          className="product-image"
          src={asset(product.image)}
          alt={`${product.name} product illustration`}
          width={460}
          height={345}
          sizes="(max-width: 700px) calc(100vw - 32px), 240px"
        />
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
