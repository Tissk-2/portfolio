import type { Metadata } from "next";
import Link from "next/link";
import { ActionButton } from "@/components/ActionButton";
import { featuredProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Signal lost (404)",
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="page-main stage-band notfound-page">
      <div className="band-wrap notfound-grid">
        <div className="notfound-wrap">
          <span className="cue-code tabular">OFF AIR · NO SIGNAL</span>
          <p className="notfound-code tabular" aria-hidden="true">
            404
          </p>
          <h1 className="notfound-title">That route is not on air</h1>
          <p className="notfound-desc">
            The page you requested moved or does not exist. Switch back to the
            main feed, open the printable resume, or jump straight to a shipped
            build.
          </p>
          <div className="notfound-actions">
            <ActionButton href="/" variant="primary" cue="Home">
              Return home
            </ActionButton>
            <ActionButton href="/resume/" variant="secondary" cue="Resume">
              Open resume
            </ActionButton>
          </div>
          <nav className="notfound-links" aria-label="Featured projects">
            {featuredProjects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}/`}
                prefetch={false}
                className="text-link text-link--dark"
                data-cue={project.title}
              >
                <span className="tabular">{String(i + 1).padStart(2, "0")}</span>{" "}
                {project.title}
              </Link>
            ))}
          </nav>
        </div>

        <aside className="nosignal-card" aria-hidden="true">
          <div className="nosignal-card__head tabular">
            <span>CH --</span>
            <span>STATUS: OFF AIR</span>
          </div>
          <div className="nosignal-card__screen">
            <div className="nosignal-card__bars">
              <span className="nosignal-card__bar nosignal-card__bar--chalk" />
              <span className="nosignal-card__bar nosignal-card__bar--cobalt" />
              <span className="nosignal-card__bar nosignal-card__bar--slate" />
              <span className="nosignal-card__bar nosignal-card__bar--graphite" />
              <span className="nosignal-card__bar nosignal-card__bar--ink" />
            </div>
            <div className="nosignal-card__stamp tabular">NO SIGNAL</div>
          </div>
          <div className="nosignal-card__meta tabular">
            <div className="nosignal-card__row">
              <span className="nosignal-card__key">SIGNAL</span>
              <span className="nosignal-card__val">NONE</span>
            </div>
            <div className="nosignal-card__row">
              <span className="nosignal-card__key">FEED</span>
              <span className="nosignal-card__val">MALANG WIB</span>
            </div>
            <div className="nosignal-card__row">
              <span className="nosignal-card__key">FALLBACK</span>
              <span className="nosignal-card__val">/</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
