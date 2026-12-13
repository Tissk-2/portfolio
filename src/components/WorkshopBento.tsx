"use client";

import Link from "next/link";
import {
  type KeyboardEvent,
  startTransition,
  useEffect,
  useRef,
  useState,
} from "react";
import { PKL_INQUIRY_MAILTO, profile, type ToolboxItem } from "@/data/profile";
import { featuredProjects, secondaryProjects } from "@/data/projects";
import { CopyAction } from "./CopyAction";
import { ArrowUpRightIcon } from "./Icons";

interface MalangClockState {
  timeLabel: string;
  windowStatus: string;
}

function getMalangClock(date: Date): MalangClockState {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "09";
  const minuteStr = parts.find((p) => p.type === "minute")?.value ?? "00";
  const hour = Number.parseInt(hourStr, 10);
  const isWeekend = weekday === "Sat" || weekday === "Sun";
  const isWorkWindow = !isWeekend && hour >= 9 && hour < 17;

  return {
    timeLabel: `${weekday}, ${hourStr}:${minuteStr} WIB`,
    windowStatus: isWorkWindow
      ? "Within Mon-Fri 09:00-17:00 WIB window"
      : isWeekend
        ? "Weekend · replies next weekday"
        : "Outside 09:00-17:00 WIB · replies next business day",
  };
}

export function WorkshopBento() {
  const toolbox: readonly ToolboxItem[] = profile.toolbox;
  const [activeToolId, setActiveToolId] = useState<string>(toolbox[0].id);
  const [clock, setClock] = useState<MalangClockState>({
    timeLabel: "UTC+7 (WIB)",
    windowStatus: "Mon-Fri · 09:00-17:00 WIB",
  });
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    function updateClock() {
      const next = getMalangClock(new Date());
      startTransition(() => {
        setClock(next);
      });
    }

    updateClock();
    const interval = window.setInterval(updateClock, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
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
      id="stack"
      className="workshop-section"
      aria-labelledby="workshop-heading"
    >
      <div className="band-inner">
        <div className="section-bar">
          <h2 id="workshop-heading" className="section-heading">
            Inside the workshop
          </h2>
          <p className="section-aside">
            Core stack, SMKN 4 background, and Malang availability.
          </p>
        </div>

        <div className="workshop-grid">
          {/* Left column (DOM first = visual first on desktop & mobile): Interactive Daily Toolbox */}
          <div className="workshop-col">
            <section
              className="bento-toolbox"
              aria-labelledby="toolbox-heading"
            >
              <div>
                <h3 id="toolbox-heading" className="bento-toolbox__title">
                  Daily toolbox
                </h3>
                <p className="bento-toolbox__desc">
                  Primary frameworks, databases, and test runners across shipped
                  builds.
                </p>
                <p className="toolbox-cue">
                  Select a stack to inspect matching projects
                </p>

                <div
                  className="toolbox-tiles"
                  role="tablist"
                  aria-label="Inspect stack area"
                >
                  {toolbox.map((tool, index) => {
                    const isActive = tool.id === activeToolId;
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
                        <span className="toolbox-tile__label">
                          {tool.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {toolbox.map((tool) => {
                const isActive = tool.id === activeToolId;
                const linkedFeatured = featuredProjects.filter((project) =>
                  tool.projectSlugs.includes(project.slug),
                );
                const linkedSide = tool.sideProjectTitle
                  ? secondaryProjects.find(
                      (p) => p.title === tool.sideProjectTitle,
                    )
                  : undefined;

                return (
                  <div
                    key={tool.id}
                    id={`toolbox-panel-${tool.id}`}
                    role="tabpanel"
                    aria-labelledby={`toolbox-tab-${tool.id}`}
                    hidden={!isActive}
                    className="toolbox-detail"
                  >
                    <div className="toolbox-detail__tools">
                      {tool.pairedTools.map((item) => (
                        <span key={item} className="toolbox-detail__tool">
                          {item}
                        </span>
                      ))}
                    </div>
                    <p className="toolbox-detail__note">{tool.summary}</p>
                    <div className="toolbox-detail__links">
                      {linkedSide ? (
                        <a
                          href={linkedSide.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-link"
                        >
                          <span>Inspect {linkedSide.title} on GitHub</span>
                          <ArrowUpRightIcon width={14} height={14} />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : null}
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
                    </div>
                  </div>
                );
              })}
            </section>
          </div>

          {/* Right column: Built past grading + Reach out for PKL or junior roles */}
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

              <div
                className="stage-pass"
                aria-label="School and stage speaking note"
              >
                <p className="stage-pass__school">{profile.school}</p>
                <p className="stage-pass__detail">
                  Malang, WIB · Stage speaker in English Storytelling and News
                  Anchor.
                </p>
              </div>
            </article>

            <article className="bento-schedule">
              <div>
                <p className="status-line">
                  <span className="status-line__dot" aria-hidden="true" />
                  <span>{profile.availability}</span>
                </p>
                <h3 className="bento-schedule__title">
                  Reach out for PKL or junior roles
                </h3>
                <p className="bento-schedule__text">
                  Copy my email or Discord below, or launch your mail app for
                  vocational PKL placements and junior engineering chats.
                </p>
                <div className="bento-schedule__actions">
                  <CopyAction
                    value={profile.email}
                    label={`Copy ${profile.email}`}
                    ariaLabel="Copy email address"
                    copiedLabel="Email copied"
                    variant="secondary"
                    size="sm"
                    mono
                  />
                  <CopyAction
                    value={profile.discord}
                    label={`Copy Discord: ${profile.discord}`}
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
                <p className="wib-availability__time tabular">
                  {clock.timeLabel}
                </p>
                <p className="wib-availability__hours">{clock.windowStatus}</p>
                <a
                  href={PKL_INQUIRY_MAILTO}
                  className="btn btn--primary btn--sm wib-availability__cta"
                >
                  Open email inquiry
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
