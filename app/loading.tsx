export default function Loading() {
  return (
    <main className="page-shell status" role="status" aria-live="polite">
      <span className="status-spinner" aria-hidden="true" />
      <p>Loading ShipYard…</p>
    </main>
  );
}
