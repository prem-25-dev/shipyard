import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "Shop gear for every adventure | ShipYard",
  description:
    "Browse thoughtful footwear, audio, wearables, and accessories for the miles, music, and moments ahead.",
};

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">GEAR FOR THE NEXT ADVENTURE</p>
        <h1>Find your next favorite thing.</h1>
        <p className="hero-copy">
          Thoughtful essentials for the miles, music, and moments ahead.
        </p>
      </section>

      <section className="catalog" aria-labelledby="catalog-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE COLLECTION</p>
            <h2 id="catalog-heading">Shop all products</h2>
          </div>
          <span className="product-count">{products.length} items</span>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
