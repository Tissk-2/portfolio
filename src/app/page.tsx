import type { Metadata } from "next";
import Link from "next/link";
import { ActionButton } from "@/components/ActionButton";
import { ArrowUpRightIcon } from "@/components/Icons";
import { ProgramStage } from "@/components/ProgramStage";
import { ToolboxConsole } from "@/components/ToolboxConsole";
import {
  featuredProjects,
  profile,
  secondaryProjects,
  site,
} from "@/data/site";
import { absoluteUrl, serializeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const flagship = featuredProjects[0];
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
        image: absoluteUrl("/og.png"),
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
        description: site.description,
        author: {
          "@id": absoluteUrl("/#person"),
        },
      },
    ],
  };

  return (
    <main id="main" tabIndex={-1} className="page-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd) }}
      />

      {/* 1. Poster Hero: Monumental Broadcast Masthead + Live Program Monitor 01 */}
      <section className="stage-band hero-band" aria-labelledby="hero-heading">
        <div className="band-wrap hero-layout">
          <div className="hero-meta">
            <span className="hero-status">
              <span className="live-dot" data-hero-pulse aria-hidden="true" />
              <span>{site.availabilityShort} · {site.school}</span>
            </span>
            <span className="hero-coords tabular">
              {site.coordinates} · {site.timezone}
            </span>
          </div>

          <h1 id="hero-heading" className="hero-wordmark" data-split="chars" data-intro>
            <span className="hero-wordmark__line">{site.firstName.toUpperCase()}</span>
            <span className="hero-wordmark__line">{site.lastName.toUpperCase()}</span>
          </h1>

          <div className="hero-bottom">
            <div className="hero-copy" data-reveal="up" data-intro data-delay="0.14">
              <p className="hero-lead">
                Full-stack software built in Malang. Class XI Software
                Engineering student shipping Laravel backends, Next.js
                interfaces, PostgreSQL schemas, and Flutter apps.
              </p>
              <div className="hero-actions">
                <ActionButton href="/#work" variant="primary" cue="Selected work">
                  Selected work
                </ActionButton>
                <ActionButton href="/resume/" variant="secondary" cue="Resume">
                  Open resume
                </ActionButton>
              </div>
            </div>

            <Link
              href={`/projects/${flagship.slug}/`}
              prefetch={false}
              className="hero-monitor"
              data-cursor="Inspect"
              data-cue={flagship.title}
              data-reveal="clip"
              data-intro
              data-delay="0.18"
            >
              <div className="hero-monitor__bar">
                <span className="hero-monitor__ch tabular">CH 01 · ON AIR</span>
                <span className="hero-monitor__name">
                  {flagship.title} · Solo client
                  <span className="sr-only"> case study</span>
                </span>
              </div>
              <figure
                className="hero-monitor__screen"
                data-gl
                data-gl-instant
              >
                <img
                  src={flagship.cover.src}
                  srcSet={flagship.cover.srcSet}
                  sizes="(max-width: 960px) 94vw, 44vw"
                  width={flagship.cover.width}
                  height={flagship.cover.height}
                  alt={flagship.cover.alt}
                  fetchPriority="high"
                  loading="eager"
                  data-critical
                  className="hero-monitor__img"
                />
              </figure>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Sticky Program Stage: Signature Scroll + Hover Switcher */}
      <ProgramStage projects={featuredProjects} />

      {/* 3. Mineral Cue Sheet: Engineering Statement, Real Facts, Bio & Interactive Toolbox */}
      <section
        id="about"
        className="sheet-band about-section"
        aria-labelledby="about-heading"
      >
        <div className="band-wrap">
          <div className="sheet-top">
            <div className="sheet-masthead" aria-hidden="true">
              <span className="sheet-masthead__tag tabular">
                <span className="sheet-masthead__tick" />
                SHEET 03 · ENGINEERING BRIEF
              </span>
              <span className="sheet-masthead__meta tabular">
                {site.coordinates} · {site.timezone} · VERIFIED REPOS
              </span>
            </div>
            <h2 id="about-heading" className="sr-only">
              Engineering approach and stack
            </h2>
            <p className="sheet-statement" data-split="lines">
              I build web software for real constraints: locking spa rooms
              against race conditions, shielding free AI quotas behind a
              loopback queue, and verifying flows with automated tests before
              shipping.
            </p>
          </div>

          <dl className="facts-strip" aria-label="Verified engineering highlights">
            {site.facts.map((fact, idx) => (
              <div key={fact.label} className="fact-cell" data-reveal="up">
                <dt className="fact-cell__label">
                  <span className="fact-cell__idx tabular" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{fact.label}</span>
                </dt>
                <dd className="fact-cell__value tabular">{fact.value}</dd>
                <dd className="fact-cell__detail">{fact.detail}</dd>
              </div>
            ))}
          </dl>

          <div className="about-grid">
            <div className="about-bio">
              <div className="sheet-subhead">
                <h3 className="about-bio__heading">Profile &amp; speaking</h3>
                <span className="sheet-subhead__code tabular" aria-hidden="true">
                  CUE 03.A
                </span>
              </div>
              <p className="about-bio__text">
                I am {profile.fullName}, a Class XI Software Engineering (RPL)
                student at {profile.school} in Malang, Indonesia. I focus on
                readable relational schemas, concurrency-safe backends, and fast
                interfaces that stay clear under real load.
              </p>
              <p className="about-bio__text">
                Outside editors and terminals, I compete in English Storytelling
                and News Anchor stage events. Presenting scripts live shapes how
                I structure case studies, UI copy, and team handoffs.
              </p>

              <dl className="stage-notes">
                {profile.competitions.map((comp, idx) => (
                  <div key={comp.name} className="stage-notes__row">
                    <dt className="stage-notes__term">
                      <span className="stage-notes__num tabular" aria-hidden="true">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{comp.name}</span>
                    </dt>
                    <dd className="stage-notes__def">{comp.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="about-toolbox">
              <div className="sheet-subhead">
                <h3 className="about-bio__heading">Daily toolbox</h3>
                <span className="sheet-subhead__code tabular" aria-hidden="true">
                  CUE 03.B
                </span>
              </div>
              <ToolboxConsole items={profile.toolbox} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Archive Index: Side Builds with Floating Pointer Preview */}
      <section
        id="archive"
        className="stage-band archive-section"
        aria-labelledby="archive-heading"
      >
        <div className="band-wrap">
          <header className="section-head">
            <div>
              <h2 id="archive-heading" className="section-title" data-split="lines">
                Side builds
              </h2>
            </div>
            <p className="section-note">
              Smaller mobile and browser experiments shipped between school and
              client work.
            </p>
          </header>

          <ul className="archive-list" data-archive-index>
            {secondaryProjects.map((item, i) => {
              const primaryHref = item.liveUrl ?? item.repoUrl;
              return (
                <li
                  key={item.title}
                  className="archive-row"
                  data-preview={item.thumb.src}
                  data-preview-alt={item.thumb.alt}
                >
                  <div className="archive-row__thumb-mobile">
                    <img
                      src={item.thumb.src}
                      width={item.thumb.width}
                      height={item.thumb.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <span className="archive-row__idx tabular">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="archive-row__main">
                    <h3 className="archive-row__title">
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="archive-row__link"
                        data-cursor="Open"
                      >
                        <span>{item.title}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </h3>
                    <p className="archive-row__desc">{item.shortLine}</p>
                  </div>

                  <span className="archive-row__stack">{item.stackCompact}</span>

                  <div className="archive-row__links">
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link text-link--dark"
                    >
                      <span>Source</span>
                      <ArrowUpRightIcon width={13} height={13} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link text-link--dark"
                      >
                        <span>Live</span>
                        <ArrowUpRightIcon width={13} height={13} />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="archive-preview" aria-hidden="true">
          <img
            src={secondaryProjects[0].thumb.src}
            width={384}
            height={240}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
    </main>
  );
}
