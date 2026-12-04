"use client";

const sampleReviews = [
  {
    name: "Jordan M.",
    title: "A thoughtful everyday pick",
    body: "The details feel considered, and it has quickly become part of my daily kit.",
  },
  {
    name: "Casey R.",
    title: "Exactly what I needed",
    body: "Simple to use, comfortable, and dependable. A great fit for everyday adventures.",
  },
  {
    name: "Taylor S.",
    title: "Would recommend",
    body: "A lovely balance of practical design and quality. I have been reaching for it all week.",
  },
];

export default function Reviews({
  productName,
  rating,
}: {
  productName: string;
  rating: number;
}) {
  return (
    <div aria-label={`Sample reviews for ${productName}`}>
      <div className="review-summary">
        <span className="review-score">{rating.toFixed(1)}</span>
        <div>
          <div className="review-stars" aria-label={`${rating} out of 5 stars`}>
            ★★★★★
          </div>
          <span>Sample shopper feedback</span>
        </div>
      </div>
      <div className="review-list">
        {sampleReviews.map((review) => (
          <article className="review-card" key={review.name}>
            <strong>{review.title}</strong>
            <p>{review.body}</p>
            <span>{review.name}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
