import type { Metadata } from "next";
import Link from "next/link";
import { ActionButton } from "@/components/ActionButton";
import { CopyAction } from "@/components/CopyAction";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { profile } from "@/data/profile";
import { featuredProjects, secondaryProjects } from "@/data/projects";
import { absoluteUrl, serializeJsonLd, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "ATS-friendly one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
  alternates: { canonical: "/resume/" },
  openGraph: {
    title: `Resume | ${profile.fullName}`,
    description:
      "ATS-friendly one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
    url: "/resume/",
    type: "profile",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Arfan Akbar Dwinarta resume and full-stack software portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Resume | ${profile.fullName}`,
    description:
      "ATS-friendly one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
    images: ["/og.jpg"],
  },
};

export default function ResumePage() {
  const displayDomain = SITE_URL.replace(/^https?:\/\//, "");
  const resumeJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/resume/"),
    name: `Resume | ${profile.fullName}`,
    description:
      "ATS-friendly one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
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
    <main id="main" tabIndex={-1} className="page-main sheet-band resume-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(resumeJsonLd) }}
      />

      <div className="band-wrap resume-sheet">
        <div className="sheet-masthead resume-masthead no-print" aria-hidden="true">
          <span className="sheet-masthead__tag tabular">
            <span className="sheet-masthead__tick" />
            SHEET · RESUME / A4 READY
          </span>
          <span className="sheet-masthead__meta tabular">
            SMKN 4 MALANG · CLASS XI RPL · REV 2026
          </span>
        </div>

        <header className="resume-head">
          <div className="resume-head__top">
            <div>
              <h1 className="resume-head__name">{profile.fullName}</h1>
              <p className="resume-head__sub">
                {profile.role} | {profile.location} | {profile.availability}
              </p>
              <p className="print-only resume-print-contact">
                <a href={`mailto:${profile.email}`}>{profile.email}</a> |{" "}
                <a href={SITE_URL}>{displayDomain}</a> |{" "}
                <a href={profile.githubUrl}>
                  github.com/{profile.githubUsername}
                </a>{" "}
                |{" "}
                <a href={profile.linkedinUrl}>
                  linkedin.com/in/arfan-akbar-dwinarta-8b068a399
                </a>
              </p>
            </div>

            <div className="resume-head__actions no-print">
              <ActionButton
                href="/arfan-akbar-dwinarta-resume.pdf"
                download="Arfan-Akbar-Dwinarta-Resume.pdf"
                variant="sheet-primary"
                size="sm"
              >
                Download PDF
              </ActionButton>
              <CopyAction
                value={profile.email}
                label="Copy email"
                copiedLabel="Email copied"
                variant="sheet-secondary"
                size="sm"
              />
              <PrintResumeButton size="sm" variant="sheet-secondary" />
            </div>
          </div>

          <section className="resume-block" aria-labelledby="summary-heading">
            <h2 id="summary-heading" className="resume-sec-label">
              <span className="resume-sec-idx tabular no-print" aria-hidden="true">
                01 /{" "}
              </span>
              Summary
            </h2>
            <p className="resume-summary-text">{profile.resumeSummary}</p>
          </section>

          <dl className="resume-ledger no-print" aria-label="Candidate summary">
            <div className="resume-ledger__cell">
              <dt className="resume-ledger__label">Availability</dt>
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
        </header>

        <section className="resume-block" aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="resume-sec-heading">
            <span className="resume-sec-idx tabular no-print" aria-hidden="true">
              02 /{" "}
            </span>
            Technical Skills
          </h2>
          <dl className="resume-skills">
            {profile.stack.map((group) => (
              <div key={group.area} className="resume-skill-row">
                <dt className="resume-skill-row__label">{group.area}:</dt>
                <dd className="resume-skill-row__value">{group.tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-block" aria-labelledby="builds-heading">
          <h2 id="builds-heading" className="resume-sec-heading">
            <span className="resume-sec-idx tabular no-print" aria-hidden="true">
              03 /{" "}
            </span>
            Projects
          </h2>
          <ol className="resume-list">
            {featuredProjects.map((project) => (
              <li key={project.slug} className="resume-row">
                <div className="resume-row__meta no-print">
                  <span className="resume-row__period tabular">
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
                      data-cue={project.title}
                    >
                      {project.title}
                    </Link>
                    <span className="print-only resume-print-meta">
                      {project.role} | {project.period}
                    </span>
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

          <div className="resume-additional">
            <h3 className="resume-additional__heading">Additional Projects</h3>
            <ul className="resume-additional__list">
              {secondaryProjects.map((item) => (
                <li key={item.title} className="resume-additional__item">
                  <a
                    href={item.liveUrl ?? item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-additional__title"
                  >
                    {item.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>{" "}
                  <span className="resume-additional__stack">
                    ({item.stack}
                    {item.liveUrl ? " · Live on Vercel" : ""}):
                  </span>{" "}
                  <span>{item.shortLine}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="resume-block resume-block--last"
          aria-labelledby="education-heading"
        >
          <h2 id="education-heading" className="resume-sec-heading">
            <span className="resume-sec-idx tabular no-print" aria-hidden="true">
              04 /{" "}
            </span>
            Education and Achievements
          </h2>
          <ul className="resume-edu-list">
            <li className="resume-edu-item">
              <div className="resume-edu-item__head">
                <span className="resume-edu-item__title">
                  {profile.school} (Vocational High School / SMK)
                </span>
                <span className="resume-edu-item__date tabular">
                  Class XI · Present
                </span>
              </div>
              <p className="resume-edu-item__detail">
                Software Engineering (Rekayasa Perangkat Lunak / RPL) ·{" "}
                {profile.location}.
              </p>
            </li>
            <li className="resume-edu-item">
              <div className="resume-edu-item__head">
                <span className="resume-edu-item__title">
                  Stage Speaking Competitions
                </span>
                <span className="resume-edu-item__date">
                  English Storytelling &amp; News Anchor
                </span>
              </div>
              <p className="resume-edu-item__detail">
                Spoken English narrative delivery, live script reading, and
                clear on-camera communication pacing.
              </p>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
