import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionButton } from "@/components/ActionButton";
import { CodeSnippetCard } from "@/components/CodeSnippetCard";
import { SignalPanel } from "@/components/SignalPanel";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from "@/components/Icons";
import { profile } from "@/data/profile";
import { featuredProjects, getFeaturedProject } from "@/data/projects";
import { absoluteUrl, serializeJsonLd } from "@/lib/site";

export const dynamicParams = false;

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
  if (!project) return { title: "Project not found" };
  const pagePath = `/projects/${project.slug}/`;
  return {
    title: project.title,
    description: project.seoDescription,
    alternates: { canonical: pagePath },
    openGraph: {
      title: `${project.title} | ${profile.fullName}`,
      description: project.seoDescription,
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
      title: `${project.title} | ${profile.fullName}`,
      description: project.seoDescription,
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
  const chNum = String(currentIndex + 1).padStart(2, "0");
  const nextChNum = String(((currentIndex + 1) % featuredProjects.length) + 1).padStart(2, "0");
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
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/#work") },
          { "@type": "ListItem", position: 3, name: project.title, item: projectUrl },
        ],
      },
    ],
  };

  return (
    <main id="main" tabIndex={-1} className="page-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd) }}
      />

      {/* Obsidian Case Header + GL Hero Plate */}
      <header className="stage-band case-hero">
        <div className="band-wrap">
          <div className="case-hero__top">
            <Link href="/#work" prefetch={false} className="case-back" data-cue="Work">
              <ArrowLeftIcon width={15} height={15} />
              <span>Back to selected work</span>
            </Link>
            <span className="cue-code tabular">
              CH {chNum} / 04 · {project.period}
            </span>
          </div>

          <div className="case-hero__grid">
            <div>
              <h1 className="case-hero__title" data-split="lines" data-intro>
                {project.title}
              </h1>
              <p className="case-hero__lead" data-reveal="up" data-intro data-delay="0.1">
                {project.oneLiner}
              </p>

              <div className="case-hero__actions" data-reveal="up" data-intro data-delay="0.16">
                <ActionButton href={project.repoUrl} external variant="primary">
                  <span>Inspect source</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </ActionButton>
                {project.liveUrl ? (
                  <ActionButton href={project.liveUrl} external variant="secondary">
                    <span>Open live site</span>
                    <ArrowUpRightIcon width={14} height={14} />
                  </ActionButton>
                ) : (
                  <ActionButton href="#architecture" variant="secondary">
                    Architecture code
                  </ActionButton>
                )}
                {project.secondaryRepoUrl ? (
                  <a
                    href={project.secondaryRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-link--dark"
                  >
                    <span>{project.secondaryRepoLabel ?? "Companion repo"}</span>
                    <ArrowUpRightIcon width={13} height={13} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </div>

            <dl className="spec-ledger" aria-label={`${project.title} specifications`}>
              {project.specs.map((spec) => (
                <div key={spec.label} className="spec-ledger__cell">
                  <dt className="spec-ledger__label">{spec.label}</dt>
                  <dd className="spec-ledger__value">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="case-hero__stage">
            <div className="case-hero__frame" data-gl data-gl-instant>
              <img
                src={heroShot.src}
                srcSet={heroShot.srcSet}
                sizes="(max-width: 1080px) 94vw, 1320px"
                width={heroShot.width}
                height={heroShot.height}
                alt={heroShot.alt}
                fetchPriority="high"
                loading="eager"
                data-critical
                className="case-hero__img"
              />
            </div>
            <figcaption className="case-hero__caption">
              {heroShot.caption}
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Mineral Paper Technical Deep-Dive */}
      <section className="sheet-band case-body" aria-label="Engineering deep dive">
        <div className="band-wrap">
          <div className="sheet-masthead case-masthead">
            <span className="sheet-masthead__tag tabular" aria-hidden="true">
              <span className="sheet-masthead__tick" />
              CUE SHEET · CH {chNum} / 04 · RUN OF SHOW
            </span>
            <nav className="case-rundown" aria-label="Jump to section">
              {project.deepDive.map((block, idx) => (
                <a
                  key={block.id}
                  href={`#${block.id}`}
                  className="case-rundown__link tabular"
                >
                  <span className="case-rundown__num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>
                    {block.id.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase())}
                  </span>
                </a>
              ))}
              <a href="#shipped" className="case-rundown__link tabular">
                <span className="case-rundown__num">
                  {String(project.deepDive.length + 1).padStart(2, "0")}
                </span>
                <span>Scope shipped</span>
              </a>
            </nav>
          </div>

          <div className="case-body__grid">
            <div className="case-narrative">
              {project.deepDive.map((block, idx) => {
                const shot =
                  typeof block.galleryIndex === "number"
                    ? project.gallery[block.galleryIndex]
                    : undefined;

                return (
                  <section
                    key={block.id}
                    id={block.id}
                    className="case-block"
                    aria-labelledby={`heading-${block.id}`}
                  >
                    <div className="case-block__cue tabular" aria-hidden="true">
                      <span>CUE {chNum}.{String(idx + 1).padStart(2, "0")}</span>
                      {block.showSnippet ? <span>CODE SHEET</span> : null}
                    </div>
                    <h2 id={`heading-${block.id}`} className="case-block__heading">
                      {block.heading}
                    </h2>
                    <p className="case-block__body">{block.body}</p>

                    {shot ? (
                      shot.compact ? (
                        <figure className="case-emblem">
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
                              shot.height > shot.width ? " is-tall" : ""
                            }`}
                          >
                            <img
                              src={shot.src}
                              srcSet={shot.srcSet}
                              sizes="(max-width: 1080px) 92vw, 760px"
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

              <section id="shipped" className="case-block" aria-labelledby="heading-shipped">
                <div className="case-block__cue tabular" aria-hidden="true">
                  <span>
                    CUE {chNum}.{String(project.deepDive.length + 1).padStart(2, "0")}
                  </span>
                  <span>DELIVERABLES</span>
                </div>
                <h2 id="heading-shipped" className="case-block__heading">
                  Scope shipped
                </h2>
                <p className="case-block__body">{project.overview}</p>
                <ul className="case-checklist">
                  {project.whatWasBuilt.map((point, idx) => (
                    <li key={point} className="case-checklist__item">
                      <span className="case-checklist__idx tabular" aria-hidden="true">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="case-sidebar" aria-label="Verification and highlights">
              <section className="verify-panel" aria-labelledby="verify-heading">
                <div className="verify-panel__cue tabular" aria-hidden="true">
                  <span>CHECK LOG · CH {chNum}</span>
                  <span>{String(project.verificationItems.length).padStart(2, "0")} PASS</span>
                </div>
                <h2 id="verify-heading" className="verify-panel__title">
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
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-link text-link--sheet"
                            >
                              {item.linkLabel ?? item.detail}
                              <span className="sr-only"> (opens in a new tab)</span>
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

              <SignalPanel
                card={project.highlightCard}
                cueTag={`TELEMETRY · CH ${chNum}`}
              />
            </aside>
          </div>
        </div>
      </section>

      {/* Next Broadcast Segment */}
      <nav className="stage-band next-segment" aria-label="Next case study">
        <div className="band-wrap next-segment__grid">
          <div className="next-segment__copy">
            <span className="cue-code tabular">NEXT · CH {nextChNum}</span>
            <h2 className="next-segment__title">{nextProject.title}</h2>
            <p className="next-segment__desc">{nextProject.nextSummary}</p>
            <div className="next-segment__actions">
              <ActionButton
                href={`/projects/${nextProject.slug}/`}
                variant="primary"
                cue={nextProject.title}
              >
                Read {nextProject.title}
              </ActionButton>
              <ActionButton href="/#work" variant="secondary" cue="Work">
                All work
              </ActionButton>
            </div>
          </div>

          <Link
            href={`/projects/${nextProject.slug}/`}
            prefetch={false}
            className="next-segment__plate"
            data-cursor="Next"
            data-cue={nextProject.title}
            aria-label={`Open ${nextProject.title} case study`}
          >
            <figure className="monitor-screen" data-gl data-gl-duration="0.9">
              <img
                src={nextProject.cover.src}
                srcSet={nextProject.cover.srcSet}
                sizes="(max-width: 960px) 94vw, 44vw"
                width={nextProject.cover.width}
                height={nextProject.cover.height}
                alt={nextProject.cover.alt}
                loading="lazy"
                decoding="async"
                className="monitor-screen__img"
              />
            </figure>
          </Link>
        </div>
      </nav>
    </main>
  );
}
