import type { Metadata } from "next";
import Link from "next/link";
import { featuredProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="shell-main">
      <section className="notfound-band" aria-labelledby="notfound-heading">
        <div className="band-inner">
          <p className="notfound__code tabular">404</p>
          <h1 id="notfound-heading" className="notfound__title">
            That page is not here
          </h1>
          <p className="notfound__desc">
            The requested route does not exist or may have moved. Return home,
            open the printable resume, or jump straight to a shipped case study.
          </p>
          <div className="notfound__actions">
            <Link href="/" prefetch={false} className="btn btn--primary">
              Return home
            </Link>
            <Link href="/resume/" prefetch={false} className="btn btn--secondary">
              Open printable resume
            </Link>
          </div>
          <nav
            aria-label="Featured projects"
            className="notfound__links"
          >
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}/`}
                prefetch={false}
                className="inline-link"
              >
                {project.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
