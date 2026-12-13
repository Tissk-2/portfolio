import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeSnippetCard } from "@/components/CodeSnippetCard";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from "@/components/Icons";
import { profile } from "@/data/profile";
import { featuredProjects, getFeaturedProject } from "@/data/projects";
import { absoluteUrl, serializeJsonLd } from "@/lib/site";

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
  const pagePath = `/projects/${project.slug}/`;
  return {
    title: project.title,
    description: project.oneLiner,
    alternates: {
      canonical: pagePath,
    },
    openGraph: {
      title: `${project.title} · ${profile.fullName}`,
      description: project.oneLiner,
      url: pagePath,
      type: "article",
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · ${profile.fullName}`,
      description: project.oneLiner,
      images: [project.cover.src],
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
  const heroShot = project.gallery[0] ?? project.cover;
  const hasLongPills = project.highlightCard.pills.some((p) => p.length > 6);
  const projectUrl = absoluteUrl(`/projects/${project.slug}/`);
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.oneLiner,
        url: projectUrl,
        codeRepository: project.repoUrl,
        ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
        image: absoluteUrl(project.cover.src),
        programmingLanguage: project.stackList,
        dateCreated: project.year,
        author: {
          "@type": "Person",
          "@id": absoluteUrl("/#person"),
          name: profile.fullName,
          url: absoluteUrl("/"),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: absoluteUrl("/#projects"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };

  return (
    <main id="main" tabIndex={-1} className="shell-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd) }}
      />
      {/* Split Case Study Header + 2x2 Spec Ledger */}
      <header className="case-hero">
        <div className="band-inner">
          <Link href="/#projects" prefetch={false} className="case-back">
            <ArrowLeftIcon width={15} height={15} />
            <span>Back to projects</span>
          </Link>

          <div className="case-hero__grid">
            <div>
              <h1 className="case-hero__title">{project.title}</h1>
              <p className="case-hero__lead">{project.oneLiner}</p>

              <div className="case-hero__actions">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  <span>Inspect source on GitHub</span>
                  <ArrowUpRightIcon width={15} height={15} />
                </a>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--secondary"
                  >
                    <span>Open live site</span>
                    <ArrowUpRightIcon width={15} height={15} />
                  </a>
                ) : (
                  <a href="#architecture" className="btn btn--secondary">
                    Skip to architecture code
                  </a>
                )}

                {project.secondaryRepoUrl ? (
                  <a
                    href={project.secondaryRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-link"
                  >
                    <span>
                      {project.secondaryRepoLabel ?? "Companion repository"}
                    </span>
                    <ArrowUpRightIcon width={14} height={14} />
                  </a>
                ) : null}
              </div>
            </div>

            <dl className="spec-ledger" aria-label={`${project.title} specs`}>
              {project.specs.map((spec) => (
                <div key={spec.label} className="spec-ledger__cell">
                  <dt className="spec-ledger__label">{spec.label}</dt>
                  <dd className="spec-ledger__value">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      {/* Soft Ice-Sky Hero Stage */}
      <section
        className="case-stage"
        aria-label={`${project.title} primary screenshot`}
      >
        <div className="band-inner">
          <figure>
            <div className="case-stage__frame">
              <img
                src={heroShot.src}
                srcSet={heroShot.srcSet}
                sizes="(max-width: 1080px) 92vw, 1080px"
                width={heroShot.width}
                height={heroShot.height}
                alt={heroShot.alt}
                fetchPriority="high"
                className="case-stage__img"
              />
            </div>
            <figcaption className="case-stage__caption">
              {heroShot.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 8 / 4 Deep-Dive Body + Verification Sidebar */}
      <section className="case-body" aria-label="Engineering deep dive">
        <div className="band-inner case-body__grid">
          <div className="case-narrative">
            {project.deepDive.map((block) => {
              const shot =
                typeof block.galleryIndex === "number"
                  ? project.gallery[block.galleryIndex]
                  : undefined;

              return (
                <section
                  key={block.id}
                  id={block.id}
                  aria-labelledby={`heading-${block.id}`}
                >
                  <h2
                    id={`heading-${block.id}`}
                    className="case-block__heading"
                  >
                    {block.heading}
                  </h2>
                  <p className="case-block__body">{block.body}</p>

                  {shot ? (
                    shot.compact ? (
                      <figure className="case-figure case-figure__emblem">
                        <img
                          src={shot.src}
                          width={shot.width}
                          height={shot.height}
                          alt={shot.alt}
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption>{shot.caption}</figcaption>
                      </figure>
                    ) : (
                      <figure className="case-figure">
                        <div
                          className={`case-figure__frame${
                            shot.height > shot.width
                              ? " case-figure__frame--tall"
                              : ""
                          }`}
                        >
                          <img
                            src={shot.src}
                            srcSet={shot.srcSet}
                            sizes="(max-width: 1080px) 92vw, 720px"
                            width={shot.width}
                            height={shot.height}
                            alt={shot.alt}
                            loading="lazy"
                            decoding="async"
                            className="case-figure__img"
                          />
                        </div>
                        <figcaption className="case-figure__caption">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    )
                  ) : null}

                  {block.showSnippet ? (
                    <CodeSnippetCard
                      filename={project.codeSnippet.filename}
                      meta={project.codeSnippet.meta}
                      code={project.codeSnippet.code}
                    />
                  ) : null}
                </section>
              );
            })}

            <section aria-labelledby="heading-shipped">
              <h2 id="heading-shipped" className="case-block__heading">
                Scope shipped
              </h2>
              <p className="case-block__body">{project.overview}</p>
              <ul className="case-checklist">
                {project.whatWasBuilt.map((point) => (
                  <li key={point} className="case-checklist__item">
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="case-sidebar" aria-label="Verification and stack notes">
            <section className="verify-card" aria-labelledby="verify-heading">
              <h2 id="verify-heading" className="verify-card__title">
                {project.verificationHeading}
              </h2>
              <ul className="verify-list">
                {project.verificationItems.map((item) => (
                  <li key={item.title} className="verify-item">
                    <span className="verify-item__icon" aria-hidden="true">
                      <CheckIcon width={13} height={13} />
                    </span>
                    <div>
                      <p className="verify-item__title">{item.title}</p>
                      <p className="verify-item__detail">
                        {item.href ? (
                          <a
                            className="verify-item__link"
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {item.linkLabel ?? item.detail}
                          </a>
                        ) : (
                          item.detail
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="highlight-card"
              aria-labelledby="highlight-heading"
            >
              <h2 id="highlight-heading" className="highlight-card__title">
                {project.highlightCard.title}
              </h2>
              <p className="highlight-card__desc">
                {project.highlightCard.description}
              </p>
              <ul
                className={`highlight-card__pills${
                  hasLongPills ? " highlight-card__pills--two" : ""
                }`}
              >
                {project.highlightCard.pills.map((pill) => (
                  <li key={pill} className="highlight-pill">
                    {pill}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </section>

      {/* Cool Mist Next Case Study Visual Banner */}
      <nav className="next-banner" aria-label="Next case study">
        <div className="band-inner next-banner__grid">
          <div>
            <h2 className="next-banner__title">
              Next case study: {nextProject.title}
            </h2>
            <p className="next-banner__desc">{nextProject.nextSummary}</p>
            <div className="next-banner__actions">
              <Link
                href={`/projects/${nextProject.slug}/`}
                prefetch={false}
                className="btn btn--primary"
              >
                Read {nextProject.title} case study
              </Link>
              <Link
                href="/#projects"
                prefetch={false}
                className="btn btn--secondary"
              >
                Back to all projects
              </Link>
              <Link
                href="/resume/"
                prefetch={false}
                className="inline-link"
              >
                Open printable resume
              </Link>
            </div>
          </div>

          <Link
            href={`/projects/${nextProject.slug}/`}
            prefetch={false}
            className="lifted-plate"
            aria-label={`Preview ${nextProject.title}`}
          >
            <img
              src={nextProject.cover.src}
              srcSet={nextProject.cover.srcSet}
              sizes="(max-width: 1080px) 92vw, 480px"
              width={nextProject.cover.width}
              height={nextProject.cover.height}
              alt={nextProject.cover.alt}
              loading="lazy"
              decoding="async"
              className="lifted-plate__img"
            />
          </Link>
        </div>
      </nav>
    </main>
  );
}
