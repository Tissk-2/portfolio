import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="not-found-page">
      <div className="container">
        <div className="not-found-card">
          <p className="section-kicker">404 · Route not found</p>
          <h1 className="not-found-card__title">
            This stop isn’t on the map yet.
          </h1>
          <p className="not-found-card__lead">
            The link may have moved or been mistyped. Head back to the main
            portfolio or browse the four featured project case studies.
          </p>
          <div className="not-found-card__actions">
            <Link href="/" className="btn-candy btn-candy--pink">
              Back to portfolio
            </Link>
            <Link href="/#work" className="btn-candy btn-candy--sky">
              Browse builds
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
