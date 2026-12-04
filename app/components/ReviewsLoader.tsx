"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <p className="reviews-loading" role="status">
      Loading reviews…
    </p>
  ),
});

export default function ReviewsLoader({
  productName,
  rating,
}: {
  productName: string;
  rating: number;
}) {
  const [showReviews, setShowReviews] = useState(false);

  return (
    <section className="reviews-section" aria-labelledby="reviews-heading">
      <div className="reviews-heading">
        <div>
          <h2 id="reviews-heading">Customer reviews</h2>
          <p>See what shoppers are saying about {productName}.</p>
        </div>
        <button
          className="reviews-button"
          type="button"
          onClick={() => setShowReviews(true)}
          disabled={showReviews}
        >
          {showReviews ? "Reviews loaded" : "Load sample reviews"}
        </button>
      </div>
      {showReviews && <Reviews productName={productName} rating={rating} />}
    </section>
  );
}
