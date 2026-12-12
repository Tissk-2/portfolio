import type { Metadata } from "next";
import Link from "next/link";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { profile } from "@/data/profile";
import { featuredProjects, secondaryProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Printable resume for Arfan Akbar Dwinarta, Full-Stack Web Developer studying Software Engineering (RPL) at SMKN 4 Malang.",
};

export default function ResumePage() {
  return (
    <main id="main" tabIndex={-1} className="resume-page">
      <div className="container">
        <div className="resume-toolbar">
          <Link href="/" className="text-link">
            Back to portfolio
          </Link>
          <PrintResumeButton />
        </div>

        <article className="resume-sheet">
          <header className="resume-head">
            <h1 className="resume-head__name">{profile.fullName}</h1>
            <p className="resume-head__role">
              {profile.role}, {profile.location}
            </p>
            <ul className="resume-contacts">
              <li>
                <a href={`mailto:${profile.email}`} className="text-link">
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Tissk-2"
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  github.com/Tissk-2
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/arfan-akbar-dwinarta-8b068a399/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </header>

          <section className="resume-section" aria-labelledby="res-summary">
            <h2 id="res-summary" className="resume-section__title">
              Summary
            </h2>
            <p className="resume-prose">
              Class XI Software Engineering (RPL) student at SMKN 4 Malang
              focused on full-stack web development with Laravel, Vue, Next.js,
              TypeScript, and PostgreSQL, alongside Flutter mobile apps. Open to
              PKL internships and junior developer roles.
            </p>
          </section>

          <section className="resume-section" aria-labelledby="res-education">
            <h2 id="res-education" className="resume-section__title">
              Education
            </h2>
            <div className="resume-entry">
              <div className="resume-entry__head">
                <h3 className="resume-entry__title">{profile.school}</h3>
                <span className="resume-entry__meta">Malang, Indonesia</span>
              </div>
              <p className="resume-entry__sub">
                {profile.program}, currently enrolled
              </p>
            </div>
          </section>

          <section className="resume-section" aria-labelledby="res-projects">
            <h2 id="res-projects" className="resume-section__title">
              Selected projects
            </h2>
            <div className="resume-entries">
              {featuredProjects.map((project) => (
                <div key={project.slug} className="resume-entry">
                  <div className="resume-entry__head">
                    <h3 className="resume-entry__title">
                      <Link
                        href={`/projects/${project.slug}/`}
                        className="text-link"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <span className="resume-entry__meta">
                      {project.stackSummary}
                    </span>
                  </div>
                  <p className="resume-entry__sub">{project.role}</p>
                  <p className="resume-prose">{project.oneLiner}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-section" aria-labelledby="res-other">
            <h2 id="res-other" className="resume-section__title">
              Other builds
            </h2>
            <ul className="resume-list">
              {secondaryProjects.map((item) => (
                <li key={item.title}>
                  <span className="resume-list__name">{item.title}</span> (
                  {item.stack}): {item.summary}
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-section" aria-labelledby="res-skills">
            <h2 id="res-skills" className="resume-section__title">
              Technical stack
            </h2>
            <dl className="resume-skills">
              {profile.stack.map((group) => (
                <div key={group.area} className="resume-skills__row">
                  <dt>{group.area}</dt>
                  <dd>{group.tools}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="resume-section" aria-labelledby="res-comp">
            <h2 id="res-comp" className="resume-section__title">
              Communication and competitions
            </h2>
            <ul className="resume-list">
              {profile.competitions.map((item) => (
                <li key={item.name}>
                  <span className="resume-list__name">{item.name}</span>:{" "}
                  {item.detail}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
