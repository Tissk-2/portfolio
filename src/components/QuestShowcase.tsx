"use client";

import Link from "next/link";
import { useState } from "react";
import type { FeaturedProject } from "@/data/projects";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/Icons";

interface QuestShowcaseProps {
  projects: FeaturedProject[];
}

type FilterKey = "all" | "fullstack" | "live";

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All 4 builds" },
  { key: "fullstack", label: "Full-stack & database" },
  { key: "live", label: "Live deployed" },
];

const screenLabelsBySlug: Record<string, string[]> = {
  "shin-joy-spa": ["Public storefront", "Admin intake", "Room schedule"],
  grafidu: ["Teacher view", "Student view", "Overview"],
};

const highlightLineBySlug: Record<string, string> = {
  "shin-joy-spa":
    "MySQL REPEATABLE-READ locks · 2-way Telegram webhooks · PHPUnit 80% + Playwright E2E",
  grafidu:
    "Role-split teacher & student spaces · Shared PostgreSQL pool · AI study & quiz tools",
};

export function QuestShowcase({ projects }: QuestShowcaseProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeScreens, setActiveScreens] = useState<Record<string, number>>({
    "shin-joy-spa": 0,
    grafidu: 0,
  });

  const visibleProjects = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "live") return Boolean(project.liveUrl);
    return (
      project.slug === "shin-joy-spa" ||
      project.slug === "grafidu" ||
      project.slug === "alnu"
    );
  });

  return (
    <div className="quests">
      <div className="sheet-head sheet-head--works">
        <div className="sheet-head__inline">
          <h2 id="work-heading" className="sheet-title">
            <span className="sheet-title__word">Works</span>
            <sup className="sheet-title__count">{visibleProjects.length}</sup>
          </h2>

          <span className="sheet-head__divider" aria-hidden="true" />

          <div
            className="filter-pills"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`filter-pill${active ? " filter-pill--active" : ""}`}
                  aria-pressed={active}
                  onClick={() => setFilter(item.key)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="sheet-lead">
          Four builds I’m proud to ship. Switch screens right inside the
          previews, inspect live deployments, or open full architecture notes.
        </p>
      </div>

      <div className="quest-grid">
        {visibleProjects.map((project, index) => {
          const tabLabels = screenLabelsBySlug[project.slug];
          const hasSwitcher = Boolean(tabLabels && project.gallery.length > 1);
          const screenIdx = activeScreens[project.slug] ?? 0;
          const currentShot = hasSwitcher
            ? (project.gallery[screenIdx] ?? project.cover)
            : project.cover;
          const isWideRow =
            visibleProjects.length % 2 === 1 &&
            index === visibleProjects.length - 1;
          const isFlagship = project.slug === "shin-joy-spa";
          const highlightLine = highlightLineBySlug[project.slug];

          return (
            <article
              key={project.slug}
              className={`quest-item${isWideRow ? " quest-item--wide" : ""}`}
            >
              <div className="quest-item__media-col">
                <div className="quest-item__frame-wrap">
                  {isFlagship ? (
                    <span className="corner-stamp" aria-hidden="true">
                      Top
                    </span>
                  ) : null}

                  <Link
                    href={`/projects/${project.slug}/`}
                    className="quest-item__frame"
                    aria-label={`Open ${project.title} case study`}
                  >
                    <img
                      key={currentShot.src}
                      src={currentShot.src}
                      width={currentShot.width}
                      height={currentShot.height}
                      alt={currentShot.alt}
                      loading="lazy"
                    />
                  </Link>
                </div>

                {hasSwitcher && tabLabels ? (
                  <div className="quest-item__switcher">
                    <div
                      className="screen-tabs"
                      role="group"
                      aria-label={`Switch ${project.title} screens`}
                    >
                      {project.gallery.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          className={`screen-tab${idx === screenIdx ? " screen-tab--active" : ""}`}
                          aria-pressed={idx === screenIdx}
                          onClick={() =>
                            setActiveScreens((prev) => ({
                              ...prev,
                              [project.slug]: idx,
                            }))
                          }
                        >
                          {tabLabels[idx] ?? `Screen ${idx + 1}`}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="quest-item__body">
                <div className="quest-item__head">
                  <div className="quest-item__title-row">
                    <h3 className="quest-item__title">
                      <Link href={`/projects/${project.slug}/`}>
                        {project.title}
                      </Link>
                    </h3>
                    <div className="quest-item__badges">
                      {isFlagship ? (
                        <span className="tag-chip tag-chip--pink">
                          Flagship build
                        </span>
                      ) : null}
                      <span
                        className={`status-chip${project.liveUrl ? " status-chip--live" : ""}`}
                      >
                        {project.badgeText}
                      </span>
                    </div>
                  </div>
                  <p className="quest-item__category">{project.category}</p>
                </div>

                <p className="quest-item__desc">{project.oneLiner}</p>

                {highlightLine ? (
                  <p className="quest-item__highlight">{highlightLine}</p>
                ) : null}

                <div className="quest-item__tags">
                  {project.stackList.slice(0, 4).map((tech) => (
                    <span key={tech} className="paper-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="quest-item__actions">
                  <Link
                    href={`/projects/${project.slug}/`}
                    className={`action-link${isFlagship ? " action-link--flagship" : " action-link--primary"}`}
                  >
                    <span>Case study</span>
                  </Link>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="action-link action-link--live"
                    >
                      <span>Live site</span>
                      <ArrowUpRightIcon className="icon-xs" />
                    </a>
                  ) : null}

                  <a
                    href={project.repoUrl}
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

      <div className="sheet-more">
        <Link href="/resume/" className="paren-link">
          ( Full printable resume → )
        </Link>
      </div>
    </div>
  );
}
