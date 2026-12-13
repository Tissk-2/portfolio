import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/Icons";
import { WorkshopBento } from "@/components/WorkshopBento";
import { profile } from "@/data/profile";
import { featuredProjects, secondaryProjects } from "@/data/projects";
import { absoluteUrl, serializeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const [shinJoy, grafidu, sinomAra, alnu] = featuredProjects;
  const sameAs = profile.socials
    .map((item) => item.href)
    .filter(
      (href): href is string =>
        typeof href === "string" && href.startsWith("https://"),
    );
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": absoluteUrl("/#person"),
        name: profile.fullName,
        alternateName: profile.handle,
        url: absoluteUrl("/"),
        image: absoluteUrl("/images/og-cover.jpg"),
        email: `mailto:${profile.email}`,
        jobTitle: profile.role,
        affiliation: {
          "@type": "EducationalOrganization",
          name: profile.school,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Malang",
          addressCountry: "ID",
        },
        sameAs,
        knowsAbout: [
          "Laravel",
          "PHP 8.4",
          "Next.js",
          "React",
          "TypeScript",
          "Vue 3",
          "PostgreSQL",
          "MySQL",
          "Flutter",
          "Playwright",
        ],
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: `${profile.fullName} Portfolio`,
        url: absoluteUrl("/"),
        description:
          "Portfolio of Arfan Akbar Dwinarta, Class XI Software Engineering student at SMKN 4 Malang shipping Laravel, Next.js, PostgreSQL, and Flutter builds.",
        author: {
          "@id": absoluteUrl("/#person"),
        },
      },
    ],
  };

  return (
    <main id="main" tabIndex={-1} className="shell-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />
      {/* Section 1: Centered Hero + Soft Ice-Sky Fanned 3-Build Collage */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="band-inner">
          <h1 id="hero-heading" className="hero__headline">
            Hey, I&apos;m Arfan.
            <br />
            Full-stack software built in Malang.
          </h1>
          <p className="hero__lead">
            Class XI Software Engineering student at SMKN 4 Malang shipping
            Laravel backends, Next.js interfaces, PostgreSQL schemas, and
            Flutter apps. Open for PKL internships and junior full-stack roles.
          </p>
          <div className="hero__actions">
            <Link
              href={`/projects/${shinJoy.slug}/`}
              prefetch={false}
              className="btn btn--primary"
            >
              Inspect Shin Joy Spa
            </Link>
            <Link
              href="/resume/"
              className="btn btn--secondary hero__desktop-resume"
            >
              Open printable resume
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="btn btn--secondary hero__mobile-email"
            >
              Email Arfan
            </a>
          </div>
        </div>
      </section>

      <section
        className="collage-stage"
        aria-label="Featured software previews"
      >
        <div className="collage-stage__grid">
          <Link
            href={`/projects/${grafidu.slug}/`}
            prefetch={false}
            className="collage-card collage-card--left"
            aria-label="Inspect Grafidu vocational LMS case study"
          >
            <img
              src={grafidu.cover.src}
              srcSet={grafidu.cover.srcSet}
              sizes="(max-width: 679px) 1px, (max-width: 1080px) 30vw, 310px"
              width={grafidu.cover.width}
              height={grafidu.cover.height}
              alt={grafidu.cover.alt}
              decoding="async"
              className="collage-card__img"
            />
            <span className="collage-card__tag">Grafidu · Team of 5</span>
          </Link>

          <Link
            href={`/projects/${shinJoy.slug}/`}
            prefetch={false}
            className="collage-card collage-card--center"
            aria-label="Inspect Shin Joy Spa booking engine case study"
          >
            <img
              src={shinJoy.cover.src}
              srcSet={shinJoy.cover.srcSet}
              sizes="(max-width: 679px) 92vw, (max-width: 1080px) 42vw, 420px"
              width={shinJoy.cover.width}
              height={shinJoy.cover.height}
              alt={shinJoy.cover.alt}
              fetchPriority="high"
              className="collage-card__img"
            />
            <span className="collage-card__tag">Shin Joy Spa · Solo client</span>
          </Link>

          <Link
            href={`/projects/${sinomAra.slug}/`}
            prefetch={false}
            className="collage-card collage-card--right"
            aria-label="Inspect Sinom ARA storefront case study"
          >
            <img
              src={sinomAra.cover.src}
              srcSet={sinomAra.cover.srcSet}
              sizes="(max-width: 679px) 1px, (max-width: 1080px) 30vw, 310px"
              width={sinomAra.cover.width}
              height={sinomAra.cover.height}
              alt={sinomAra.cover.alt}
              decoding="async"
              className="collage-card__img"
            />
            <span className="collage-card__tag">Sinom ARA · Solo</span>
          </Link>
        </div>

        <p className="collage-stage__caption collage-stage__caption--desktop">
          Left to right: Grafidu vocational LMS, Shin Joy Spa booking engine,
          and Sinom ARA storefront.
        </p>
        <p className="collage-stage__caption collage-stage__caption--mobile">
          Shin Joy Spa bilingual storefront.
        </p>
      </section>

      {/* Section 2: Inside the workshop (5/7 Asymmetric Bento) */}
      <WorkshopBento />

      {/* Section 3: Full-Width Cool Mist Editorial Split (Grafidu) */}
      <section
        id="grafidu"
        className="grafidu-band"
        aria-labelledby="grafidu-heading"
      >
        <div className="band-inner grafidu-split">
          <Link
            href={`/projects/${grafidu.slug}/`}
            prefetch={false}
            className="lifted-plate"
            aria-label="Open Grafidu vocational LMS case study"
          >
            <img
              src={grafidu.cover.src}
              srcSet={grafidu.cover.srcSet}
              sizes="(max-width: 1080px) 92vw, 620px"
              width={grafidu.cover.width}
              height={grafidu.cover.height}
              alt={grafidu.cover.alt}
              className="lifted-plate__img"
              loading="lazy"
              decoding="async"
            />
          </Link>

          <div>
            <h2 id="grafidu-heading" className="grafidu-copy__title">
              {grafidu.title}
            </h2>
            <p className="card-context">{grafidu.cardContext}</p>
            <p className="grafidu-copy__body">
              5-person vocational competition LMS built for XI RPL classes.
              Students track grades and assignments while teachers manage classes
              and generate quizzes through a loopback-only 9Router AI gateway
              with per-user concurrency limits.
            </p>
            <p className="mono-spec">
              Next.js App Router · TypeScript · PostgreSQL (postgres.js) ·
              9Router · Hashed sessions
            </p>
            <div className="grafidu-copy__actions">
              <Link
                href={`/projects/${grafidu.slug}/`}
                prefetch={false}
                className="btn btn--primary"
              >
                Open Grafidu case study
              </Link>
              <a
                href={grafidu.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-link"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon width={15} height={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Open Asymmetric 60/40 Hairline Duo (Sinom ARA + ALNU) */}
      <section
        className="duo-section"
        aria-label="Sinom ARA and ALNU featured projects"
      >
        <div className="duo-grid">
          <article className="duo-item">
            <Link
              href={`/projects/${sinomAra.slug}/`}
              prefetch={false}
              className="duo-item__media"
              aria-label="Read Sinom ARA case study"
            >
              <img
                src={sinomAra.cover.src}
                srcSet={sinomAra.cover.srcSet}
                sizes="(max-width: 900px) 92vw, 540px"
                width={sinomAra.cover.width}
                height={sinomAra.cover.height}
                alt={sinomAra.cover.alt}
                className="duo-item__img"
                loading="lazy"
                decoding="async"
              />
            </Link>

            <div className="duo-item__head">
              <h2 className="duo-item__title">{sinomAra.title}</h2>
              <span className="duo-item__stack">
                Next.js 16 · React 19 · Framer Motion
              </span>
            </div>
            <p className="card-context">{sinomAra.cardContext}</p>

            <p className="duo-item__desc">
              Solo retail ordering and reseller storefront built for ARA Sinom
              Malang (unlaunched), paired with an isolated Framer Motion
              choreography lab live on Vercel and checked with Vitest and
              Playwright.
            </p>

            <div className="duo-item__links">
              <Link
                href={`/projects/${sinomAra.slug}/`}
                prefetch={false}
                className="inline-link"
              >
                Read Sinom ARA case study
              </Link>
              {sinomAra.liveUrl ? (
                <a
                  href={sinomAra.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link inline-link--muted"
                >
                  <span>Visit Vercel experiment</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </a>
              ) : null}
            </div>
          </article>

          <article className="duo-item">
            <Link
              href={`/projects/${alnu.slug}/`}
              prefetch={false}
              className="duo-item__media"
              aria-label="Read ALNU case study"
            >
              <img
                src={alnu.cover.src}
                srcSet={alnu.cover.srcSet}
                sizes="(max-width: 900px) 92vw, 540px"
                width={alnu.cover.width}
                height={alnu.cover.height}
                alt={alnu.cover.alt}
                className="duo-item__img"
                loading="lazy"
                decoding="async"
              />
            </Link>

            <div className="duo-item__head">
              <h2 className="duo-item__title">{alnu.title}</h2>
              <span className="duo-item__stack">
                HTML5 · CSS · JS · PHP · SQL
              </span>
            </div>
            <p className="card-context">{alnu.cardContext}</p>

            <p className="duo-item__desc">
              2-person Indonesian flora and fauna catalog kept live on GitHub
              Pages with wildlife audio, extended by a separate modular PHP and
              SQL backend for auth, avatar uploads, likes, comments, and quizzes.
            </p>

            <div className="duo-item__links">
              <Link
                href={`/projects/${alnu.slug}/`}
                prefetch={false}
                className="inline-link"
              >
                Read ALNU case study
              </Link>
              {alnu.liveUrl ? (
                <a
                  href={alnu.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link inline-link--muted"
                >
                  <span>Open GitHub Pages</span>
                  <ArrowUpRightIcon width={14} height={14} />
                </a>
              ) : null}
            </div>
          </article>
        </div>
      </section>

      {/* Section 5: Soft Ice-Sky Horizontal Side Builds Shelf */}
      <section className="side-shelf" aria-labelledby="side-builds-heading">
        <div className="band-inner side-shelf__grid">
          <div>
            <h2 id="side-builds-heading" className="section-heading">
              Side builds
            </h2>
            <p className="side-shelf__lead">
              Smaller mobile and browser experiments shipped between school
              projects.
            </p>
          </div>

          <ul className="side-list">
            {secondaryProjects.map((item) => (
              <li key={item.title} className="side-row">
                <a
                  href={item.liveUrl ?? item.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="side-row__thumb"
                  aria-label={`Open ${item.title}`}
                >
                  <img
                    src={item.thumb.src}
                    width={item.thumb.width}
                    height={item.thumb.height}
                    alt={item.thumb.alt}
                    className="side-row__img"
                    loading="lazy"
                    decoding="async"
                  />
                </a>

                <div className="side-row__meta">
                  <h3 className="side-row__title">{item.title}</h3>
                  <p className="side-row__desc">{item.shortLine}</p>
                  <div className="side-row__links">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-link"
                    >
                      <span>Source</span>
                      <ArrowUpRightIcon width={13} height={13} />
                    </a>
                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-link inline-link--muted"
                      >
                        <span>Live app</span>
                        <ArrowUpRightIcon width={13} height={13} />
                      </a>
                    ) : null}
                  </div>
                </div>

                <span className="side-row__stack">{item.stackCompact}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
