import Link from "next/link";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="band-inner site-footer__inner">
        <div>
          <p className="site-footer__name">{profile.fullName}</p>
          <p className="site-footer__meta">
            {profile.location} · {profile.classLabel} · {profile.availability}
          </p>
        </div>

        <div className="site-footer__groups site-footer__links">
          <nav className="site-footer__nav" aria-label="Footer navigation">
            <Link href="/" prefetch={false}>
              Home
            </Link>
            <Link href="/resume/" prefetch={false}>
              Resume
            </Link>
          </nav>

          <div className="site-footer__contact" aria-label="Contact links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span className="site-footer__discord">
              Discord: {profile.discord}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
