import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProjects, getFeaturedProject } from "@/data/projects";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getFeaturedProject(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.title,
    description: project.oneLiner,
    openGraph: {
      title: `${project.title} | Arfan Akbar Dwinarta`,
      description: project.oneLiner,
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt,
        },
      ],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getFeaturedProject(slug);
  if (!project) notFound();

  const currentIndex = featuredProjects.findIndex((p) => p.slug === slug);
  const nextProject =
    featuredProjects[(currentIndex + 1) % featuredProjects.length];

  return (
    <main id="main" tabIndex={-1} className="case-page">
      <article className="container">
        <div className="case-top">
          <Link href="/#work" className="text-link">
            Back to selected work
          </Link>
        </div>

        <header className="case-header">
          <h1 className="case-header__title">{project.title}</h1>
          <p className="case-header__lead">{project.oneLiner}</p>

          <div className="case-header__actions">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
            >
              Inspect GitHub repo
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                Open live site
              </a>
            ) : null}
            {project.secondaryRepoUrl ? (
              <a
                href={project.secondaryRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                {project.secondaryRepoLabel ?? "Related repository"}
              </a>
            ) : null}
          </div>

          <dl className="case-meta">
            <div className="case-meta__item">
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div className="case-meta__item">
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div className="case-meta__item">
              <dt>Category</dt>
              <dd>{project.category}</dd>
            </div>
            <div className="case-meta__item">
              <dt>Stack</dt>
              <dd>{project.stackList.join(", ")}</dd>
            </div>
          </dl>
        </header>

        <section className="case-gallery" aria-label={`${project.title} screens`}>
          {project.gallery.map((shot, idx) => (
            <figure key={shot.src} className="capture-plate" data-kind="product">
              <div className="capture-plate__frame">
                <img
                  src={shot.src}
                  width={shot.width}
                  height={shot.height}
                  alt={shot.alt}
                  fetchPriority={idx === 0 ? "high" : undefined}
                  loading={idx === 0 ? undefined : "lazy"}
                />
              </div>
              <figcaption className="capture-plate__caption">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </section>

        <div className="case-body">
          <section className="case-section" aria-labelledby="case-overview">
            <h2 id="case-overview" className="case-section__title">
              Context
            </h2>
            <div className="case-section__content">
              <p>{project.overview}</p>
              <p className="case-context-note">{project.context}.</p>
            </div>
          </section>

          <section className="case-section" aria-labelledby="case-built">
            <h2 id="case-built" className="case-section__title">
              What shipped
            </h2>
            <ul className="case-list">
              {project.whatWasBuilt.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          <section className="case-section" aria-labelledby="case-arch">
            <h2 id="case-arch" className="case-section__title">
              Architecture notes
            </h2>
            <ul className="case-list">
              {project.architectureNotes.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          <section className="case-section" aria-labelledby="case-verify">
            <h2 id="case-verify" className="case-section__title">
              Verification
            </h2>
            <ul className="case-list">
              {project.verificationNotes.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        </div>

        <nav className="case-next" aria-label="Next case study">
          <span className="case-next__label">Next case study</span>
          <Link
            href={`/projects/${nextProject.slug}/`}
            className="case-next__link"
          >
            {nextProject.title}
          </Link>
        </nav>
      </article>
    </main>
  );
}
