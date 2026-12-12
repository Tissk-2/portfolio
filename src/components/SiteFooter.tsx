import Link from "next/link";
import { MailIcon } from "@/components/Icons";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

export function SiteFooter() {
  return (
    <div className="footer-wrap">
      <div className="ticket-seam" aria-hidden="true" />
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="site-footer__cta">
            <a
              href={`mailto:${profile.email}`}
              className="footer-email-pill"
            >
              <MailIcon className="icon-xs" />
              <span>{profile.email}</span>
            </a>
          </div>

          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link href="/" className="nav-brand nav-brand--inverse">
                <img
                  src={profile.avatar.src}
                  width={profile.avatar.width}
                  height={profile.avatar.height}
                  alt=""
                  aria-hidden="true"
                  className="nav-brand__avatar"
                />
                <span className="nav-brand__name">{profile.fullName}</span>
              </Link>
              <p className="site-footer__note">{profile.colophonNote}</p>
              <p className="site-footer__place">
                @{profile.githubUsername} · {profile.location}
              </p>
            </div>

            <nav className="site-footer__col" aria-label="Case studies">
              <p className="site-footer__heading">Case studies</p>
              <ul className="site-footer__list">
                {featuredProjects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}/`}
                      className="site-footer__link"
                    >
                      {project.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="site-footer__col" aria-label="Sections">
              <p className="site-footer__heading">Sections</p>
              <ul className="site-footer__list">
                <li>
                  <Link href="/#work" className="site-footer__link">
                    Works
                  </Link>
                </li>
                <li>
                  <Link href="/#stack" className="site-footer__link">
                    Stack &amp; skills
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="site-footer__link">
                    Profile
                  </Link>
                </li>
                <li>
                  <Link href="/#arcade" className="site-footer__link">
                    Arcade
                  </Link>
                </li>
                <li>
                  <Link href="/resume/" className="site-footer__link">
                    Printable resume
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
