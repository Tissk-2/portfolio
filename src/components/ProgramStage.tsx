"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ActionButton } from "./ActionButton";
import { ArrowUpRightIcon } from "./Icons";
import { ease, prefersReducedMotion, scrollToTarget } from "@/engine";
import { usePage } from "@/engine/next";
import type { FeaturedProject } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

interface ProgramStageProps {
  projects: FeaturedProject[];
}

export function ProgramStage({ projects }: ProgramStageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const consoleRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);

  const animateReadout = useCallback(() => {
    if (!consoleRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      consoleRef.current,
      { autoAlpha: 0.35, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.38, ease: ease.out, overwrite: true },
    );
  }, []);

  const selectProject = useCallback(
    (index: number) => {
      setActiveIndex((prev) => {
        if (prev !== index) animateReadout();
        return index;
      });
    },
    [animateReadout],
  );

  usePage(
    useCallback(() => {
      const root = stageRef.current;
      if (!root) return;
      const plates = gsap.utils.toArray<HTMLElement>("[data-chapter-plate]", root);
      const triggers = plates.map((plate, i) =>
        ScrollTrigger.create({
          trigger: plate,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => selectProject(i),
          onEnterBack: () => selectProject(i),
        }),
      );
      return () => {
        triggers.forEach((st) => st.kill());
      };
    }, [selectProject]),
  );

  const active = projects[activeIndex] ?? projects[0];
  const cueNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(projects.length).padStart(2, "0");

  return (
    <section
      id="work"
      ref={stageRef}
      className="stage-band work-section"
      aria-labelledby="work-heading"
    >
      <div className="band-wrap">
        <header className="section-head">
          <div>
            <h2 id="work-heading" className="section-title" data-split="lines">
              Selected work
            </h2>
          </div>
          <p className="section-note">
            Four documented builds across Laravel, Next.js, Vue 3, PostgreSQL,
            MySQL, and PHP. Scroll or cue a channel to inspect.
          </p>
        </header>

        <div className="program-grid">
          {/* Desktop Sticky Control Console */}
          <aside className="program-console" aria-label="Active project readout">
            <div className="program-console__sticky">
              <div className="program-console__status">
                <span className="cue-code tabular">
                  <span className="cue-code__dot" aria-hidden="true" />
                  CUE {cueNumber} / {totalNumber}
                </span>
                <span className="program-console__period tabular">
                  {active.period}
                </span>
              </div>

              <div ref={consoleRef} className="program-readout">
                <h3 className="program-readout__title">{active.title}</h3>
                <p className="program-readout__role">{active.cardContext}</p>
                <p className="program-readout__summary">{active.oneLiner}</p>
                <p className="program-readout__stack">{active.stackSummary}</p>

                <div className="program-readout__actions">
                  <ActionButton
                    href={`/projects/${active.slug}/`}
                    variant="primary"
                    cue={active.title}
                  >
                    Read case study
                  </ActionButton>
                  <a
                    href={active.liveUrl ?? active.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-link--dark"
                  >
                    <span>{active.liveUrl ? "Live site" : "GitHub"}</span>
                    <ArrowUpRightIcon width={14} height={14} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>

              <nav className="cue-selector" aria-label="Jump to project">
                {projects.map((project, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      className={`cue-row${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "true" : undefined}
                      onMouseEnter={() => selectProject(i)}
                      onFocus={() => selectProject(i)}
                      onClick={() => {
                        selectProject(i);
                        scrollToTarget(`#plate-${project.slug}`);
                      }}
                    >
                      <span className="cue-row__num tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="cue-row__label">{project.title}</span>
                      <span className="cue-row__role">{project.role}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Scrolling Program Monitor Plates */}
          <div className="program-reel">
            {projects.map((project, i) => {
              const num = String(i + 1).padStart(2, "0");
              const isShinJoy = project.slug === "shin-joy-spa";
              return (
                <article
                  key={project.slug}
                  id={`plate-${project.slug}`}
                  data-chapter-plate
                  className="monitor-card"
                  aria-labelledby={`plate-heading-${project.slug}`}
                >
                  <div className="monitor-card__bar">
                    <span className="monitor-card__ch tabular">CH {num}</span>
                    <span className="monitor-card__meta">
                      {project.category} · {project.role}
                    </span>
                    <span className="monitor-card__year tabular">
                      {project.year}
                    </span>
                  </div>

                  <Link
                    href={`/projects/${project.slug}/`}
                    prefetch={false}
                    className="monitor-screen-link"
                    data-cursor="Inspect"
                    data-cue={project.title}
                    aria-label={`Open ${project.title} case study`}
                  >
                    <figure
                      className={`monitor-screen${
                        project.slug === "grafidu" ? " monitor-screen--wide" : ""
                      }`}
                      data-gl
                      data-gl-duration="0.95"
                    >
                      <img
                        src={project.cover.src}
                        srcSet={project.cover.srcSet}
                        sizes="(max-width: 960px) 94vw, 62vw"
                        width={project.cover.width}
                        height={project.cover.height}
                        alt={project.cover.alt}
                        loading={i === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="monitor-screen__img"
                      />
                    </figure>
                  </Link>

                  {isShinJoy ? (
                    <Link
                      href={`/projects/${project.slug}/#schedule`}
                      prefetch={false}
                      className="monitor-inset-link"
                      data-cursor="Schedule"
                      data-cue="Room schedule"
                    >
                      <div className="monitor-inset">
                        <figure
                          className="monitor-inset__frame"
                          data-gl
                          data-gl-duration="0.9"
                        >
                          <img
                            src="/images/shin-joy-schedule-card.webp"
                            srcSet="/images/shin-joy-schedule-card-640.webp 640w, /images/shin-joy-schedule-card.webp 1024w"
                            sizes="(max-width: 960px) 92vw, 480px"
                            width={1024}
                            height={590}
                            alt="Shin Joy Spa daily room schedule showing Anggrek and Melati suite assignments and cleaning windows"
                            loading="lazy"
                            decoding="async"
                            className="monitor-screen__img"
                          />
                        </figure>
                        <div className="monitor-inset__copy">
                          <span className="monitor-inset__label">
                            Admin room schedule
                          </span>
                          <p className="monitor-inset__desc">
                            MySQL REPEATABLE-READ locks serialize Anggrek and
                            Melati suite approvals with cleaning buffers.
                          </p>
                        </div>
                      </div>
                    </Link>
                  ) : null}

                  <div className="monitor-card__caption">
                    <h3
                      id={`plate-heading-${project.slug}`}
                      className="monitor-card__title"
                    >
                      <Link
                        href={`/projects/${project.slug}/`}
                        prefetch={false}
                        className="monitor-card__title-link"
                        data-cue={project.title}
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="monitor-card__desc">{project.cover.caption}</p>

                    <div className="monitor-card__mobile-only">
                      <p className="monitor-card__summary">{project.nextSummary}</p>
                      <p className="monitor-card__stack">
                        {project.stackList.slice(0, 4).join(" / ")}
                      </p>
                      <div className="monitor-card__actions">
                        <ActionButton
                          href={`/projects/${project.slug}/`}
                          variant="primary"
                          size="sm"
                          cue={project.title}
                        >
                          Read case study
                        </ActionButton>
                        <a
                          href={project.liveUrl ?? project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-link text-link--dark"
                        >
                          <span>{project.liveUrl ? "Live site" : "GitHub"}</span>
                          <ArrowUpRightIcon width={14} height={14} />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
