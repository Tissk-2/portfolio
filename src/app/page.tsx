import type { Metadata } from "next";
import Link from "next/link";
import { CopyAction } from "@/components/CopyAction";
import { ArrowUpRightIcon } from "@/components/Icons";
import { WorkshopBento } from "@/components/WorkshopBento";
import { PKL_INQUIRY_MAILTO, profile } from "@/data/profile";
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
      {/* Section 1: Centered Hero + Desktop Ice-Sky Fanned 3-Build Collage */}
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
              href="/#projects"
              prefetch={false}
              className="btn btn--primary"
            >
              Explore featured builds
            </Link>
            <Link
              href="/resume/"
              className="btn btn--secondary hero__desktop-resume"
            >
              Open printable resume
            </Link>
            <a
              href={PKL_INQUIRY_MAILTO}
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
            <span className="collage-card__tag">
              <span>Grafidu · Team of 5</span>
              <ArrowUpRightIcon width={12} height={12} />
            </span>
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
              sizes="(max-width: 679px) 1px, (max-width: 1080px) 42vw, 420px"
              width={shinJoy.cover.width}
              height={shinJoy.cover.height}
              alt={shinJoy.cover.alt}
              fetchPriority="high"
              className="collage-card__img"
            />
            <span className="collage-card__tag">
              <span>Shin Joy Spa · Solo client</span>
              <ArrowUpRightIcon width={12} height={12} />
            </span>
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
            <span className="collage-card__tag">
              <span>Sinom ARA · Solo</span>
              <ArrowUpRightIcon width={12} height={12} />
            </span>
          </Link>
        </div>

        <p className="collage-stage__caption">
          Select any preview to inspect its engineering case study.
        </p>
      </section>

      {/* Section 2: Featured Builds (Flagship Shin Joy Spa -> Grafidu -> Sinom ARA & ALNU) */}
      <section
        id="projects"
        className="projects-lead"
        aria-labelledby="projects-heading"
      >
        <div className="band-inner">
          <div className="section-bar">
            <h2 id="projects-heading" className="section-heading">
              Featured builds
            </h2>
            <p className="section-aside">
              Solo client software, competition entries, and live web builds.
            </p>
          </div>

          <article className="flagship-stage">
            <Link
              href={`/projects/${shinJoy.slug}/`}
              prefetch={false}
              className="flagship-stage__media"
              aria-label="Open Shin Joy Spa engineering case study"
            >
              <img
                src="/images/shin-joy-schedule-card.webp"
                srcSet="/images/shin-joy-schedule-card-640.webp 640w, /images/shin-joy-schedule-card.webp 1024w"
                sizes="(max-width: 1080px) 92vw, 620px"
                width={1024}
                height={590}
                alt="Shin Joy Spa admin room schedule showing Anggrek suite reservations and cleaning buffers"
                className="flagship-stage__img"
                decoding="async"
              />
            </Link>

            <div className="flagship-stage__copy">
              <div className="flagship-stage__head">
                <h3 className="flagship-stage__title">
                  Shin Joy Spa: room locks and two-way Telegram
                </h3>
                <span className="flagship-stage__year tabular">
                  {shinJoy.period}
                </span>
              </div>
              <p className="flagship-stage__meta">{shinJoy.cardContext}</p>
              <p className="flagship-stage__body">
                Bilingual Laravel and Vue 3 booking platform serializing room
                approvals under MySQL REPEATABLE-READ isolation, paired with a
                2-second transactional outbox and verified Telegram staff
                webhooks.
              </p>
              <p className="flagship-stage__spec">
                PHP 8.4 · Laravel · Vue 3 · MySQL · PHPUnit 80% · Playwright E2E
              </p>
              <div className="flagship-stage__actions">
                <Link
                  href={`/projects/${shinJoy.slug}/`}
                  prefetch={false}
                  className="btn btn--on-blue"
                >
                  Read Shin Joy Spa case study
                </Link>
                <a
                  href={shinJoy.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-link inline-link--on-blue"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon width={15} height={15} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Featured #2: Full-Width Cool Mist Editorial Split (Grafidu) */}
      <section id="grafidu" className="grafidu-band" aria-labelledby="grafidu-heading">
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
            <h3 id="grafidu-heading" className="grafidu-copy__title">
              {grafidu.title}
            </h3>
            <p className="card-context">{grafidu.cardContext}</p>
            <p className="grafidu-copy__body">
              Vocational LMS built for XI RPL classes where students track
              grades and assignments while teachers manage grading queues and
              generate quizzes via a loopback-only 9Router gateway with
              per-user rate limits.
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
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured #3 & #4: Open 50/50 Hairline Duo (Sinom ARA + ALNU) */}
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
              <h3 className="duo-item__title">{sinomAra.title}</h3>
              <span className="duo-item__stack">
                Next.js 16 · React 19 · Framer Motion
              </span>
            </div>
            <p className="card-context">{sinomAra.cardContext}</p>

            <p className="duo-item__desc">
              Retail ordering and reseller partnership tiers for ARA Sinom,
              isolated from a live Framer Motion choreography experiment hosted
              on Vercel and verified with Vitest and Playwright.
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
                  <span className="sr-only"> (opens in a new tab)</span>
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
              <h3 className="duo-item__title">{alnu.title}</h3>
              <span className="duo-item__stack">
                HTML5 · CSS · JS · PHP · SQL
              </span>
            </div>
            <p className="card-context">{alnu.cardContext}</p>

            <p className="duo-item__desc">
              Indonesian flora and fauna catalog with embedded wildlife audio on
              GitHub Pages, extended by a separate PHP and SQL backend for auth,
              avatar uploads, likes, comments, and quizzes.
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
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </article>
        </div>
      </section>

      {/* Section 3: Inside the Workshop (#stack, Bio, Malang Availability) */}
      <WorkshopBento />

      {/* Section 4: Soft Ice-Sky Horizontal Side Builds Shelf */}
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
            {secondaryProjects.map((item) => {
              const primaryHref = item.liveUrl ?? item.repoUrl;
              return (
                <li key={item.title} className="side-row">
                  <a
                    href={primaryHref}
                    target="_blank"
                    rel="noreferrer"
                    className="side-row__thumb"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={item.thumb.src}
                      width={item.thumb.width}
                      height={item.thumb.height}
                      alt=""
                      className="side-row__img"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>

                  <div className="side-row__meta">
                    <h3 className="side-row__title">
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noreferrer"
                        className="side-row__title-link"
                      >
                        {item.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </h3>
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
                        <span className="sr-only"> (opens in a new tab)</span>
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
                          <span className="sr-only">
                            {" "}
                            (opens in a new tab)
                          </span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <span className="side-row__stack">{item.stackCompact}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Section 5: Closing PKL & Resume Band */}
      <section className="closing-band" aria-labelledby="closing-heading">
        <div className="band-inner closing-band__inner">
          <div>
            <h2 id="closing-heading" className="closing-band__title">
              Hiring for a PKL internship or junior full-stack role?
            </h2>
            <p className="closing-band__desc">
              Available from Malang (WIB) for remote or on-site web engineering
              teams. Grab the one-page PDF resume or copy my email directly.
            </p>
          </div>

          <div className="closing-band__actions">
            <Link
              href="/resume/"
              prefetch={false}
              className="btn btn--primary"
            >
              Open printable resume
            </Link>
            <CopyAction
              value={profile.email}
              label={`Copy ${profile.email}`}
              ariaLabel="Copy email address"
              copiedLabel="Email copied"
              variant="secondary"
              mono
            />
            <a href={PKL_INQUIRY_MAILTO} className="inline-link">
              Open email app
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
