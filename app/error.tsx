"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="page-shell status" role="alert">
      <p className="eyebrow">SOMETHING WENT WRONG</p>
      <h1>We hit a snag loading this page.</h1>
      <p>It is probably temporary. Try again, or head back to the collection.</p>
      <div className="status-actions">
        <button className="primary-link" type="button" onClick={() => retry()}>
          Try again
        </button>
        <Link className="secondary-link" href="/">
          Browse the collection
        </Link>
      </div>
    </main>
  );
}
