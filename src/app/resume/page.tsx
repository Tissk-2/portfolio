import type { Metadata } from "next";
import Link from "next/link";
import { CopyAction } from "@/components/CopyAction";
import { ArrowUpRightIcon } from "@/components/Icons";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { profile } from "@/data/profile";
import { featuredProjects, secondaryProjects } from "@/data/projects";
import { absoluteUrl, serializeJsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Printable one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
  alternates: {
    canonical: "/resume/",
  },
  openGraph: {
    title: `Resume · ${profile.fullName}`,
    description:
      "Printable one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
    url: "/resume/",
    type: "profile",
  },
};

export default function ResumePage() {
  const resumeJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/resume/"),
    name: `Resume · ${profile.fullName}`,
    description:
      "Printable one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
    mainEntity: {
      "@type": "Person",
      "@id": absoluteUrl("/#person"),
      name: profile.fullName,
      jobTitle: profile.role,
      url: absoluteUrl("/"),
      email: `mailto:${profile.email}`,
      affiliation: {
        "@type": "EducationalOrganization",
        name: profile.school,
      },
      sameAs: [profile.githubUrl, profile.linkedinUrl],
    },
  };

  return (
    <main id="main" tabIndex={-1} className="shell-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(resumeJsonLd) }}
      />
      {/* Identity Header + Action Controls + 3-Column Ledger */}
      <header className="resume-header">
        <div className="band-inner">
          <div className="resume-header__top">
            <div>
              <h1 className="resume-header__name">{profile.fullName}</h1>
              <p className="resume-header__sub">
                {profile.role} · {profile.classLabel} · {profile.location}
              </p>
              <p className="print-only">
                Ajaarpan2@gmail.com · github.com/Tissk-2 ·
                linkedin.com/in/arfan-akbar-dwinarta-8b068a399 · Discord: tissk2
              </p>
            </div>

            <div className="resume-header__actions no-print">
              <CopyAction
                value={profile.email}
                label="Copy email"
                ariaLabel="Copy email address"
                copiedLabel="Email copied"
                variant="secondary"
                size="sm"
              />
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon width={14} height={14} />
              </a>
              <a
                href="/arfan-akbar-dwinarta-resume.pdf"
                download="Arfan-Akbar-Dwinarta-Resume.pdf"
                className="btn btn--secondary btn--sm"
              >
                Download PDF
              </a>
              <PrintResumeButton size="sm" />
            </div>
          </div>

          <dl className="resume-ledger" aria-label="Candidate summary">
            <div className="resume-ledger__cell">
              <dt className="resume-ledger__label resume-ledger__label--open">
                Availability
              </dt>
              <dd className="resume-ledger__value">{profile.availability}</dd>
              <dd className="resume-ledger__meta">
                {profile.availabilityDetail}
              </dd>
            </div>

            <div className="resume-ledger__cell">
              <dt className="resume-ledger__label">Education</dt>
              <dd className="resume-ledger__value">
                {profile.school}, Class XI
              </dd>
              <dd className="resume-ledger__meta">
                Software Engineering (RPL), Present
              </dd>
            </div>

            <div className="resume-ledger__cell">
              <dt className="resume-ledger__label">Stage competitions</dt>
              <dd className="resume-ledger__value">
                English Storytelling &amp; News Anchor
              </dd>
              <dd className="resume-ledger__meta">
                Spoken narrative and live on-camera pacing
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Hairline Chronological Selected Engineering Builds */}
      <section className="resume-builds" aria-labelledby="builds-heading">
        <div className="band-inner">
          <h2 id="builds-heading" className="section-heading">
            Selected engineering builds
          </h2>

          <ol className="resume-list">
            {featuredProjects.map((project) => (
              <li key={project.slug} className="resume-row">
                <div className="resume-row__meta">
                  <span className="resume-row__year tabular">
                    {project.period}
                  </span>
                  <span className="resume-row__role">{project.role}</span>
                </div>

                <div>
                  <div className="resume-row__head">
                    <Link
                      href={`/projects/${project.slug}/`}
                      prefetch={false}
                      className="resume-row__title"
                    >
                      {project.title}
                      <span
                        className="resume-link-arrow no-print"
                        aria-hidden="true"
                      >
                        {" "}
                        →
                      </span>
                    </Link>
                    <span className="resume-row__stack">
                      {project.stackSummary}
                    </span>
                  </div>

                  <ul className="resume-row__bullets">
                    {project.resumeBullets.map((bullet) => (
                      <li key={bullet} className="resume-row__bullet">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cool Mist Bottom Band: Technical Stack + Side Builds & Contact */}
      <section className="resume-bottom" aria-label="Technical stack and contact">
        <div className="band-inner resume-bottom__grid">
          <div>
            <h2 className="section-heading">Technical stack</h2>
            <dl className="resume-sublist">
              {profile.stack.map((group) => (
                <div key={group.area}>
                  <dt className="resume-subitem__title">{group.area}</dt>
                  <dd className="resume-subitem__detail">{group.tools}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="section-heading">Side builds and contact</h2>
            <ul className="resume-sublist">
              {secondaryProjects.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.liveUrl ?? item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="resume-subitem__title"
                  >
                    {item.title} ({item.liveUrl ? "Vercel" : item.stackCompact})
                    <span
                      className="resume-link-arrow no-print"
                      aria-hidden="true"
                    >
                      {" "}
                      ↗
                    </span>
                  </a>
                  <p className="resume-subitem__detail">{item.shortLine}</p>
                </li>
              ))}
            </ul>

            <div className="resume-contact-strip no-print">
              <a href={`mailto:${profile.email}`}>Email: {profile.email}</a>
              <span>Discord: {profile.discord}</span>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                GitHub: github.com/{profile.githubUsername}
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                LinkedIn profile
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
