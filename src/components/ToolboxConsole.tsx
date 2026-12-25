"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import { ArrowUpRightIcon } from "./Icons";
import type { ToolboxItem } from "@/data/profile";
import { getFeaturedProject } from "@/data/projects";

interface ToolboxConsoleProps {
  items: readonly ToolboxItem[];
}

export function ToolboxConsole({ items }: ToolboxConsoleProps) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "laravel");
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === selectedId),
  );
  const active = items[activeIndex] ?? items[0];

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = (index + 1) % items.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = (index - 1 + items.length) % items.length;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = items.length - 1;
    }
    if (next >= 0) {
      e.preventDefault();
      const target = items[next];
      setSelectedId(target.id);
      document.getElementById(`toolbox-tab-${target.id}`)?.focus();
    }
  }

  const linkedProjects = active.projectSlugs
    .map((slug) => getFeaturedProject(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="toolbox-rack">
      <div
        className="toolbox-tabs"
        role="tablist"
        aria-label="Technical stack tracks"
      >
        {items.map((item, idx) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              id={`toolbox-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`toolbox-panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              className={`toolbox-tab${isSelected ? " is-active" : ""}`}
              onClick={() => setSelectedId(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span className="toolbox-tab__code">{item.code}</span>
              <span className="toolbox-tab__label">{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`toolbox-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`toolbox-tab-${active.id}`}
        className="toolbox-panel"
        tabIndex={0}
      >
        <div className="toolbox-panel__head">
          <h3 className="toolbox-panel__title">{active.label}</h3>
          <span className="toolbox-panel__code tabular">
            TRACK {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")} · {active.code}
          </span>
        </div>

        <p className="toolbox-panel__summary">{active.summary}</p>

        <ul className="toolbox-chips" aria-label={`${active.label} tools`}>
          {active.pairedTools.map((tool) => (
            <li key={tool} className="toolbox-chip">
              {tool}
            </li>
          ))}
        </ul>

        <div className="toolbox-links">
          <span className="toolbox-links__label">Used in:</span>
          <div className="toolbox-links__list">
            {linkedProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}/`}
                prefetch={false}
                className="text-link text-link--sheet"
                data-cue={project.title}
              >
                <span>{project.title}</span>
                <ArrowUpRightIcon width={13} height={13} />
              </Link>
            ))}
            {active.sideProjectTitle ? (
              <a
                href="#archive"
                className="text-link text-link--sheet"
              >
                <span>{active.sideProjectTitle}</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
