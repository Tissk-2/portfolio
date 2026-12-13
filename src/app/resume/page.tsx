import type { Metadata } from "next";
import Link from "next/link";
import { CopyAction } from "@/components/CopyAction";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { profile } from "@/data/profile";
import { featuredProjects, secondaryProjects } from "@/data/projects";
import { absoluteUrl, serializeJsonLd, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "ATS-friendly one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
  alternates: {
    canonical: "/resume/",
  },
  openGraph: {
    title: `Resume · ${profile.fullName}`,
    description:
      "ATS-friendly one-page software engineering resume for Arfan Akbar Dwinarta (SMKN 4 Malang, Class XI RPL).",
    url: "/resume/",
    type: "profile",
  },
};

export default function ResumePage() {
  const displayDomain = SITE_URL.replace(/^https?:\/\//, "");
  const resumeJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/resume/"),
    name: `Resume · ${profile.fullName}`,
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
    <main id="main" tabIndex={-1} className="shell-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(resumeJsonLd) }}
      />
      {/* Identity Header + Action Controls + Summary */}
      <header className="resume-header">
        <div className="band-inner">
          <div className="resume-header__top">
            <div>
              <h1 className="resume-header__name">{profile.fullName}</h1>
              <p className="resume-header__sub">
                {profile.role} | {profile.location} | {profile.availability}
              </p>
              <p className="print-only resume-print-contact">
                <a href={`mailto:${profile.email}`}>{profile.email}</a> |{" "}
                <a href={SITE_URL}>{displayDomain}</a> |{" "}
                <a href={profile.githubUrl}>github.com/{profile.githubUsername}</a>{" "}
                |{" "}
                <a href={profile.linkedinUrl}>
                  linkedin.com/in/arfan-akbar-dwinarta-8b068a399
                </a>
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
              <PrintResumeButton size="sm" variant="secondary" />
              <a
                href="/arfan-akbar-dwinarta-resume.pdf"
                download="Arfan-Akbar-Dwinarta-Resume.pdf"
                className="btn btn--primary btn--sm"
              >
                Download PDF
              </a>
            </div>
          </div>

          <section className="resume-summary" aria-labelledby="summary-heading">
            <h2 id="summary-heading" className="resume-section-label">
              Summary
            </h2>
            <p className="resume-summary__text">{profile.resumeSummary}</p>
          </section>

          <dl className="resume-ledger no-print" aria-label="Candidate summary">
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

      {/* Section 2: Technical Skills (ATS-standard categories placed directly below Summary) */}
      <section className="resume-skills-band" aria-labelledby="skills-heading">
        <div className="band-inner">
          <h2 id="skills-heading" className="section-heading">
            Technical Skills
          </h2>
          <dl className="resume-skills-grid">
            {profile.stack.map((group) => (
              <div key={group.area} className="resume-skill-row">
                <dt className="resume-skill-row__label">{group.area}:</dt>
                <dd className="resume-skill-row__value">{group.tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Section 3: Projects (Chronological Engineering Projects + Additional Projects) */}
      <section className="resume-builds" aria-labelledby="builds-heading">
        <div className="band-inner">
          <h2 id="builds-heading" className="section-heading">
            Projects
          </h2>

          <ol className="resume-list">
            {featuredProjects.map((project) => (
              <li key={project.slug} className="resume-row">
                <div className="resume-row__meta no-print">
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
                    rel="noreferrer"
                    className="resume-additional__title"
                  >
                    {item.title}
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
        </div>
      </section>

      {/* Section 4: Education and Achievements (Single-column ATS-clean footer section) */}
      <section
        className="resume-bottom"
        aria-labelledby="education-heading"
      >
        <div className="band-inner">
          <h2 id="education-heading" className="section-heading">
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
                {profile.location}. Availability: {profile.availability} (
                {profile.availabilityDetail}).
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
        </div>
      </section>
    </main>
  );
}
