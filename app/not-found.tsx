import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell not-found">
      <p className="eyebrow">404 · NOT IN THE COLLECTION</p>
      <h1>We couldn&apos;t find that product.</h1>
      <p>It may have moved on. Take a look at everything that&apos;s here.</p>
      <Link className="primary-link" href="/">
        Browse the collection
      </Link>
    </main>
  );
}
