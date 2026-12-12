import Link from "next/link";
import { CopyAction } from "@/components/CopyAction";
import {
  ArrowUpRightIcon,
  DatabaseIcon,
  DiscordIcon,
  FileIcon,
  GitHubIcon,
  InstagramIcon,
  LayoutIcon,
  LinkedInIcon,
  MailIcon,
  MicIcon,
  MobileIcon,
  ServerIcon,
  StarFourIcon,
  TrophyIcon,
  YouTubeIcon,
} from "@/components/Icons";
import { MarqueeBar } from "@/components/MarqueeBar";
import { QuestShowcase } from "@/components/QuestShowcase";
import { profile } from "@/data/profile";
import { featuredProjects, secondaryProjects } from "@/data/projects";

const marqueeItems = [
  "Laravel",
  "Next.js",
  "Vue 3",
  "TypeScript",
  "PostgreSQL",
  "Flutter",
  "Tailwind CSS",
  "Playwright",
  "Malang to Production",
  "Honkai: Star Rail",
];

const mosaicConfig = [
  {
    tone: "mosaic-card--sky-solid",
    Icon: ServerIcon,
    badges: ["PHP", "LRV"],
    href: "/projects/shin-joy-spa/",
    cta: "Shin Joy Spa",
  },
  {
    tone: "mosaic-card--pink-solid",
    Icon: LayoutIcon,
    badges: ["TS", "NX"],
    href: "/projects/sinom-ara/",
    cta: "Sinom ARA",
  },
  {
    tone: "mosaic-card--sky-soft",
    Icon: DatabaseIcon,
    badges: ["PG", "SQL"],
    href: "/projects/grafidu/",
    cta: "Grafidu",
  },
  {
    tone: "mosaic-card--pink-soft",
    Icon: MobileIcon,
    badges: ["FLT", "E2E"],
    href: "/#arcade",
    cta: "Side quests",
  },
];

export default function HomePage() {
  const [featuredSideQuest, ...arcadeGames] = secondaryProjects;

  return (
    <main id="main" tabIndex={-1} className="page-sheets">
      <div className="sheet-frame">
        <div className="sheet sheet--hero">
          <section className="hero" aria-labelledby="hero-heading">
            <div className="hero__backdrop" aria-hidden="true">
              <img
                src="/images/hero-sky-express.jpg"
                width={1344}
                height={756}
                alt=""
                className="hero__art"
                fetchPriority="high"
              />
              <div className="hero__fade-left" />
              <div className="hero__fade-bottom" />
            </div>

            <div className="container hero__inner">
              <div className="hero__copy">
                <p className="hero__status">
                  <span className="hero__status-open">Open for PKL</span>
                  <span>Class XI RPL, SMKN 4 Malang</span>
                </p>

                <h1 id="hero-heading" className="hero__title">
                  Hey, I’m Arfan,
                  <span className="hero__alias-line">
                    known online as{" "}
                    <span className="hero__alias">
                      Tissk!
                      <StarFourIcon className="hero__star" />
                    </span>
                  </span>
                </h1>

                <p className="hero__lead">
                  Full-stack developer building{" "}
                  <strong>Laravel backends</strong>,{" "}
                  <strong>Next.js &amp; Vue apps</strong>, and{" "}
                  <strong>Flutter tools</strong> in Malang when I’m not playing
                  Honkai: Star Rail.
                </p>

                <div className="hero__actions">
                  <a
                    className="btn-candy btn-candy--pink"
                    href={`mailto:${profile.email}`}
                  >
                    <MailIcon className="icon-xs" />
                    <span>Say hi by email</span>
                  </a>

                  <Link className="btn-candy btn-candy--sky" href="/resume/">
                    <FileIcon className="icon-xs" />
                    <span>Grab my resume</span>
                  </Link>

                  <div className="hero__socials" aria-label="Quick social links">
                    <a
                      href="https://github.com/Tissk-2"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-pill"
                      aria-label="GitHub @Tissk-2"
                      title="GitHub @Tissk-2"
                    >
                      <GitHubIcon className="icon-sm" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/arfan-akbar-dwinarta-8b068a399/"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-pill"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                    >
                      <LinkedInIcon className="icon-sm" />
                    </a>
                    <a
                      href="https://www.youtube.com/@arfanypkzt"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-pill"
                      aria-label="YouTube @arfanypkzt"
                      title="YouTube @arfanypkzt"
                    >
                      <YouTubeIcon className="icon-sm" />
                    </a>
                    <a
                      href="https://www.instagram.com/arfanypkzt/"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-pill"
                      aria-label="Instagram @arfanypkzt"
                      title="Instagram @arfanypkzt"
                    >
                      <InstagramIcon className="icon-sm" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <MarqueeBar items={marqueeItems} />
        </div>
      </div>

      <div className="sheet-frame">
        <section
          id="work"
          className="sheet sheet--paper"
          aria-labelledby="work-heading"
        >
          <div className="container">
            <QuestShowcase projects={featuredProjects} />
          </div>
        </section>
      </div>

      <div className="sheet-frame">
        <section
          id="stack"
          className="sheet sheet--paper"
          aria-labelledby="stack-heading"
        >
          <div className="container">
            <div className="sheet-head sheet-head--split">
              <div>
                <h2 id="stack-heading" className="sheet-title">
                  <span className="sheet-title__word">Stack</span>
                  <sup className="sheet-title__count">
                    {profile.stack.length}
                  </sup>
                </h2>
                <p className="sheet-lead">
                  Core areas I build and ship across web backends, frontend UIs,
                  relational databases, and mobile apps.
                </p>
              </div>

              <Link href="/resume/" className="paren-link">
                ( View resume → )
              </Link>
            </div>

            <div className="mosaic-grid" aria-label="Equipped stack and tools">
              {profile.stack.map((group, idx) => {
                const cfg = mosaicConfig[idx % mosaicConfig.length];
                const Icon = cfg.Icon;
                const tools = group.tools.split(",").map((t) => t.trim());
                return (
                  <article
                    key={group.area}
                    className={`mosaic-card ${cfg.tone}`}
                  >
                    <div className="mosaic-card__cluster" aria-hidden="true">
                      <span className="mosaic-circle mosaic-circle--icon">
                        <Icon className="icon-sm" />
                      </span>
                      {cfg.badges.map((code) => (
                        <span
                          key={code}
                          className="mosaic-circle mosaic-circle--code"
                        >
                          {code}
                        </span>
                      ))}
                    </div>

                    <div className="mosaic-card__center">
                      <h3 className="mosaic-card__title">( {group.area} )</h3>
                      <p className="mosaic-card__note">{group.note}</p>
                      <div className="mosaic-card__chips">
                        {tools.map((tool) => (
                          <span key={tool} className="mosaic-chip">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mosaic-card__foot">
                      <Link href={cfg.href} className="mosaic-card__more">
                        <span>( {cfg.cta} )</span>
                        <ArrowUpRightIcon className="icon-xs" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <div className="sheet-frame">
        <section
          id="about"
          className="sheet sheet--paper"
          aria-labelledby="about-heading"
        >
          <div className="container">
            <div className="sheet-head sheet-head--split">
              <div>
                <h2 id="about-heading" className="sheet-title">
                  <span className="sheet-title__word">Profile</span>
                </h2>
                <p className="sheet-lead">
                  Projects that outgrew school assignments, backed by stage
                  speaking and competition practice.
                </p>
              </div>
              <Link href="/#contact" className="paren-link">
                ( Say hello → )
              </Link>
            </div>

            <div className="profile-shell">
              <div className="profile-shell__bar">
                <div className="profile-shell__id">
                  <div className="profile-shell__avatar-ring">
                    <img
                      src={profile.avatar.src}
                      width={profile.avatar.width}
                      height={profile.avatar.height}
                      alt={profile.avatar.alt}
                      className="profile-shell__avatar"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <p className="profile-shell__role">
                      {profile.program} · {profile.school}
                    </p>
                    <h3 className="profile-shell__name">{profile.fullName}</h3>
                    <div className="profile-shell__tags">
                      <span className="tag-chip tag-chip--sky">
                        Path: Erudition
                      </span>
                      <span className="tag-chip tag-chip--pink">
                        Element: Quantum
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={`mailto:${profile.email}`}
                  className="profile-email-pill"
                >
                  <MailIcon className="icon-xs" />
                  <span>{profile.email}</span>
                </a>
              </div>

              <div className="profile-inner">
                <div className="profile-inner__top">
                  <span className="profile-inner__label">Passenger note</span>
                  <StarFourIcon className="profile-inner__star" />
                </div>

                <p className="profile-inner__bio">
                  Most of my builds start as class prototypes and keep evolving
                  long after grading: wiring up MySQL room locks, two-way
                  Telegram staff webhooks, PostgreSQL dashboards, and Flutter
                  audio apps. Off duty, I spend my time in Honkai: Star Rail.
                </p>

                <div className="profile-stage">
                  <p className="dossier-label">Stage &amp; competitions</p>
                  <div className="dossier-stage__list">
                    <div className="stage-item stage-item--gold">
                      <span className="stage-item__icon">
                        <TrophyIcon className="icon-sm" />
                      </span>
                      <div>
                        <h4 className="stage-item__title">
                          {profile.competitions[0].name}
                        </h4>
                        <p className="stage-item__desc">
                          {profile.competitions[0].detail}
                        </p>
                      </div>
                    </div>

                    <div className="stage-item stage-item--sky">
                      <span className="stage-item__icon">
                        <MicIcon className="icon-sm" />
                      </span>
                      <div>
                        <h4 className="stage-item__title">
                          {profile.competitions[1].name}
                        </h4>
                        <p className="stage-item__desc">
                          {profile.competitions[1].detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="sheet-frame">
        <section
          id="arcade"
          className="sheet sheet--paper"
          aria-labelledby="arcade-heading"
        >
          <div className="container">
            <div className="sheet-head">
              <h2 id="arcade-heading" className="sheet-title">
                <span className="sheet-title__word">Arcade</span>
                <sup className="sheet-title__count">
                  {secondaryProjects.length}
                </sup>
              </h2>
              <p className="sheet-lead">
                Folklore audiobooks and playable browser math games I shipped
                along the way.
              </p>
            </div>

            <div className="arcade-layout">
              {featuredSideQuest ? (
                <article className="arcade-feature">
                  <a
                    href={
                      featuredSideQuest.liveUrl ?? featuredSideQuest.repoUrl
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="arcade-feature__media"
                    aria-label={`Open ${featuredSideQuest.title}`}
                  >
                    <img
                      src={featuredSideQuest.thumb.src}
                      width={featuredSideQuest.thumb.width}
                      height={featuredSideQuest.thumb.height}
                      alt={featuredSideQuest.thumb.alt}
                      loading="lazy"
                    />
                  </a>

                  <div className="arcade-feature__body">
                    <div className="arcade-feature__top">
                      <h3 className="arcade-feature__title">
                        <a
                          href={
                            featuredSideQuest.liveUrl ??
                            featuredSideQuest.repoUrl
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          {featuredSideQuest.title}
                        </a>
                      </h3>
                      <span className="tag-chip tag-chip--sky">
                        Flutter audiobook
                      </span>
                    </div>

                    <p className="arcade-feature__desc">
                      {featuredSideQuest.summary}
                    </p>

                    <p className="arcade-stack">
                      {featuredSideQuest.stack
                        .split(",")
                        .map((s) => s.trim())
                        .join(" · ")}
                    </p>

                    <div className="arcade-actions">
                      <a
                        href={featuredSideQuest.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="action-link"
                      >
                        <GitHubIcon className="icon-xs" />
                        <span>GitHub repo</span>
                        <ArrowUpRightIcon className="icon-xs" />
                      </a>
                    </div>
                  </div>
                </article>
              ) : null}

              <div className="arcade-list">
                {arcadeGames.map((item) => {
                  const targetUrl = item.liveUrl ?? item.repoUrl;
                  const stackLine = item.stack
                    .split(",")
                    .map((s) => s.trim())
                    .join(" · ");
                  return (
                    <article key={item.title} className="arcade-row">
                      <a
                        href={targetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="arcade-row__thumb"
                        aria-label={`Open ${item.title}`}
                      >
                        <img
                          src={item.thumb.src}
                          width={item.thumb.width}
                          height={item.thumb.height}
                          alt={item.thumb.alt}
                          loading="lazy"
                        />
                      </a>

                      <div className="arcade-row__body">
                        <div className="arcade-row__top">
                          <h3 className="arcade-row__title">
                            <a
                              href={targetUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {item.title}
                            </a>
                          </h3>
                          {item.liveUrl ? (
                            <span className="status-chip status-chip--live">
                              Playable
                            </span>
                          ) : null}
                        </div>

                        <p className="arcade-row__desc">{item.summary}</p>
                        <p className="arcade-stack">{stackLine}</p>

                        <div className="arcade-actions">
                          {item.liveUrl ? (
                            <a
                              href={item.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="action-link action-link--live"
                            >
                              <span>Play live</span>
                              <ArrowUpRightIcon className="icon-xs" />
                            </a>
                          ) : null}
                          <a
                            href={item.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="action-link"
                          >
                            <GitHubIcon className="icon-xs" />
                            <span>GitHub</span>
                            <ArrowUpRightIcon className="icon-xs" />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="sheet-frame">
        <section
          id="contact"
          className="sheet sheet--paper sheet--contact"
          aria-labelledby="contact-heading"
        >
          <div className="container">
            <div className="contact-split">
              <div className="contact-lead">
                <p className="section-kicker section-kicker--mint">
                  Open for PKL &amp; junior roles
                </p>
                <h2 id="contact-heading" className="sheet-title">
                  <span className="sheet-title__word">Contact</span>
                </h2>
                <p className="sheet-lead">
                  Want to talk code, PKL internships, junior roles, or Star
                  Rail? Reach out by email or Discord, or grab my printable
                  resume directly.
                </p>

                <div className="contact-lead__actions">
                  <Link href="/resume/" className="btn-candy btn-candy--pink">
                    <FileIcon className="icon-xs" />
                    <span>Open printable resume</span>
                  </Link>
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-candy btn-candy--sky"
                  >
                    <MailIcon className="icon-xs" />
                    <span>Email Arfan</span>
                  </a>
                </div>
              </div>

              <div className="contact-box">
                <div className="channel-row">
                  <div className="channel-row__info">
                    <span className="channel-row__label">
                      <MailIcon className="icon-xs" />
                      <span>Email</span>
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="channel-row__value"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <CopyAction value={profile.email} label="Copy email" />
                </div>

                <div className="channel-row">
                  <div className="channel-row__info">
                    <span className="channel-row__label">
                      <DiscordIcon className="icon-xs" />
                      <span>Discord</span>
                    </span>
                    <span className="channel-row__value">
                      {profile.discord}
                    </span>
                  </div>
                  <CopyAction value={profile.discord} label="Copy Discord" />
                </div>

                <div className="channel-row channel-row--links">
                  <span className="channel-row__label">Elsewhere</span>
                  <div className="channel-links">
                    <a
                      href="https://github.com/Tissk-2"
                      target="_blank"
                      rel="noreferrer"
                      className="signal-link"
                    >
                      <GitHubIcon className="icon-sm" />
                      <span>GitHub</span>
                      <ArrowUpRightIcon className="icon-xs" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/arfan-akbar-dwinarta-8b068a399/"
                      target="_blank"
                      rel="noreferrer"
                      className="signal-link"
                    >
                      <LinkedInIcon className="icon-sm" />
                      <span>LinkedIn</span>
                      <ArrowUpRightIcon className="icon-xs" />
                    </a>
                    <a
                      href="https://www.youtube.com/@arfanypkzt"
                      target="_blank"
                      rel="noreferrer"
                      className="signal-link"
                    >
                      <YouTubeIcon className="icon-sm" />
                      <span>YouTube</span>
                      <ArrowUpRightIcon className="icon-xs" />
                    </a>
                    <a
                      href="https://www.instagram.com/arfanypkzt/"
                      target="_blank"
                      rel="noreferrer"
                      className="signal-link"
                    >
                      <InstagramIcon className="icon-sm" />
                      <span>Instagram</span>
                      <ArrowUpRightIcon className="icon-xs" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
