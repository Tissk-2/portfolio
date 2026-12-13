"use client";

import Link from "next/link";
import {
  type KeyboardEvent,
  startTransition,
  useEffect,
  useRef,
  useState,
} from "react";
import { profile, type ToolboxItem } from "@/data/profile";
import { featuredProjects, secondaryProjects } from "@/data/projects";
import { CopyAction } from "./CopyAction";

function formatWibTime(date: Date): string {
  const formatted = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
  return `${formatted} WIB`;
}

export function WorkshopBento() {
  const toolbox: readonly ToolboxItem[] = profile.toolbox;
  const [activeToolId, setActiveToolId] = useState<string>(toolbox[0].id);
  const [wibTime, setWibTime] = useState<string>("UTC+7 (WIB)");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    function updateClock() {
      const nextTime = formatWibTime(new Date());
      startTransition(() => {
        setWibTime(nextTime);
      });
    }

    updateClock();
    const interval = window.setInterval(updateClock, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const activeTool =
    toolbox.find((item) => item.id === activeToolId) ?? toolbox[0];

  const shinJoy = featuredProjects[0];

  const linkedFeatured = featuredProjects.filter((project) =>
    activeTool.projectSlugs.includes(project.slug),
  );
  const linkedSide = activeTool.sideProjectTitle
    ? secondaryProjects.find((p) => p.title === activeTool.sideProjectTitle)
    : undefined;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % toolbox.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + toolbox.length) % toolbox.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = toolbox.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveToolId(toolbox[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section
      id="workshop"
      className="workshop-section"
      aria-labelledby="workshop-heading"
    >
      <div className="band-inner">
        <div className="section-bar">
          <h2 id="workshop-heading" className="section-heading">
            Inside the workshop
          </h2>
          <p className="section-aside">
            Shipped builds, core tools, and Malang PKL availability.
          </p>
        </div>

        <div className="workshop-grid">
          {/* Left 5-col stack: Built past grading + Interactive Daily toolbox */}
          <div className="workshop-col">
            <article className="bento-bio">
              <div>
                <h3 className="bento-bio__title">Built past grading</h3>
                <p className="bento-bio__text">
                  Most of my software starts as a Class XI RPL assignment or
                  client brief in Malang and keeps evolving until the edge cases
                  hold up: booking locks, AI rate limits, and repeatable tests.
                  I am looking for a PKL or junior web team where I can ship
                  full-stack features and learn from production code reviews.
                </p>
                <div className="bento-bio__link">
                  <Link href="/resume/" className="inline-link">
                    Read full resume
                  </Link>
                </div>
              </div>

              <div className="stage-pass" aria-label="School and stage speaking note">
                <p className="stage-pass__meta">Malang, WIB</p>
                <p className="stage-pass__school">{profile.school}</p>
                <p className="stage-pass__detail">
                  Stage speaker in English Storytelling and News Anchor.
                </p>
              </div>
            </article>

            <section
              id="stack"
              className="bento-toolbox"
              aria-labelledby="toolbox-heading"
            >
              <div>
                <h3 id="toolbox-heading" className="bento-toolbox__title">
                  Daily toolbox
                </h3>
                <p className="bento-toolbox__desc">
                  Primary frameworks, databases, and test runners across my shipped builds.
                </p>
                <p className="toolbox-cue">
                  Select a stack to inspect shipped builds
                </p>

                <div
                  className="toolbox-tiles"
                  role="tablist"
                  aria-label="Inspect stack area"
                >
                  {toolbox.map((tool, index) => {
                    const isActive = tool.id === activeTool.id;
                    return (
                      <button
                        key={tool.id}
                        id={`toolbox-tab-${tool.id}`}
                        ref={(el) => {
                          tabRefs.current[index] = el;
                        }}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`toolbox-panel-${tool.id}`}
                        tabIndex={isActive ? 0 : -1}
                        className={`toolbox-tile${isActive ? " toolbox-tile--active" : ""}`}
                        onClick={() => setActiveToolId(tool.id)}
                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                      >
                        <span className="toolbox-tile__code">{tool.code}</span>
                        <span className="toolbox-tile__label">{tool.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                id={`toolbox-panel-${activeTool.id}`}
                role="tabpanel"
                aria-labelledby={`toolbox-tab-${activeTool.id}`}
                className="toolbox-detail"
                aria-live="polite"
              >
                <div className="toolbox-detail__tools">
                  {activeTool.pairedTools.map((item) => (
                    <span key={item} className="toolbox-detail__tool">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="toolbox-detail__note">{activeTool.summary}</p>
                <div className="toolbox-detail__links">
                  {linkedFeatured.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}/`}
                      prefetch={false}
                      className="inline-link"
                    >
                      Inspect {project.title}
                    </Link>
                  ))}
                  {linkedSide ? (
                    <a
                      href={linkedSide.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-link"
                    >
                      Inspect {linkedSide.title} on GitHub
                    </a>
                  ) : null}
                </div>
              </div>
            </section>
          </div>

          {/* Right 7-col stack: Flagship Denim-Blue Shin Joy Spa + Live WIB Availability */}
          <div className="workshop-col workshop-col--right">
            <article id="projects" className="bento-flagship">
              <div className="bento-flagship__head">
                <div>
                  <h3 className="bento-flagship__title">
                    Shin Joy Spa: room locks and two-way Telegram
                  </h3>
                  <p className="bento-flagship__meta">{shinJoy.cardContext}</p>
                </div>
                <span className="bento-flagship__year tabular">
                  {shinJoy.period}
                </span>
              </div>

              <Link
                href={`/projects/${shinJoy.slug}/`}
                prefetch={false}
                className="bento-flagship__media"
                aria-label="Open Shin Joy Spa engineering case study"
              >
                <img
                  src="/images/shin-joy-booking-live.webp"
                  srcSet="/images/shin-joy-booking-live-640.webp 640w, /images/shin-joy-booking-live.webp 1120w"
                  sizes="(max-width: 1080px) 90vw, 590px"
                  width={1120}
                  height={644}
                  alt="Shin Joy Spa live reservation form and December 2026 slot checker"
                  className="bento-flagship__img"
                  loading="lazy"
                  decoding="async"
                />
              </Link>

              <div className="bento-flagship__foot">
                <p className="bento-flagship__summary">
                  Bilingual Laravel + Vue 3 booking engine with MySQL REPEATABLE-READ
                  isolation, 2s transactional outbox, and PHPUnit 80% + Playwright E2E.
                </p>
                <Link
                  href={`/projects/${shinJoy.slug}/`}
                  prefetch={false}
                  className="btn btn--on-blue"
                >
                  Read case study
                </Link>
              </div>
            </article>

            <article className="bento-schedule">
              <div>
                <p className="status-line">
                  <span className="status-line__dot" aria-hidden="true" />
                  <span>{profile.availability}</span>
                </p>
                <h3 className="bento-schedule__title">
                  Schedule an internship chat
                </h3>
                <p className="bento-schedule__text">
                  Available from Malang (WIB) for vocational PKL placements or
                  junior web engineering roles.
                </p>
                <div className="bento-schedule__actions">
                  <CopyAction
                    value={profile.email}
                    label={profile.email}
                    ariaLabel="Copy email address"
                    copiedLabel="Email copied"
                    variant="secondary"
                    size="sm"
                    mono
                  />
                  <CopyAction
                    value={profile.discord}
                    label={`Discord: ${profile.discord}`}
                    ariaLabel="Copy Discord handle"
                    copiedLabel="Discord copied"
                    variant="secondary"
                    size="sm"
                    mono
                  />
                </div>
              </div>

              <div
                className="wib-availability"
                aria-label="Malang WIB availability"
              >
                <p className="wib-availability__head">Local time · Malang</p>
                <p className="wib-availability__time tabular">{wibTime}</p>
                <p className="wib-availability__hours">
                  Mon-Fri · 09:00-17:00 WIB
                </p>
                <a
                  href="mailto:Ajaarpan2@gmail.com?subject=PKL%20%2F%20Junior%20Developer%20Inquiry"
                  className="btn btn--primary btn--sm wib-availability__cta"
                >
                  Send PKL inquiry
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
