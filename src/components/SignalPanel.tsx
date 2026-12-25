"use client";

import { useId, useState, type KeyboardEvent } from "react";
import type { ProjectHighlightCard } from "@/data/projects";

interface SignalPanelProps {
  card: ProjectHighlightCard;
  cueTag: string;
}

export function SignalPanel({ card, cueTag }: SignalPanelProps) {
  const baseId = useId();
  const steps = card.cadenceSteps;
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!steps || steps.length === 0) {
    return (
      <section className="signal-panel" aria-labelledby={`${baseId}-heading`}>
        <div className="signal-panel__head">
          <span className="signal-panel__cue tabular">{cueTag}</span>
          <span className="signal-panel__mode tabular">SPEC</span>
        </div>
        <h2 id={`${baseId}-heading`} className="signal-panel__title">
          {card.title}
        </h2>
        <p className="signal-panel__desc">{card.description}</p>
        <ul className="signal-pills">
          {card.pills.map((pill) => (
            <li key={pill} className="signal-pill tabular">
              {pill}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const active = steps[selectedIndex] ?? steps[0];
  const progressPct = ((selectedIndex + 1) / steps.length) * 100;

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!steps) return;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = (index + 1) % steps.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = (index - 1 + steps.length) % steps.length;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = steps.length - 1;
    }
    if (next >= 0) {
      e.preventDefault();
      setSelectedIndex(next);
      document.getElementById(`${baseId}-tab-${next}`)?.focus();
    }
  }

  return (
    <section className="signal-panel signal-panel--interactive" aria-labelledby={`${baseId}-heading`}>
      <div className="signal-panel__head">
        <span className="signal-panel__cue tabular">{cueTag}</span>
        <span className="signal-panel__mode tabular">
          STEP {String(selectedIndex + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
        </span>
      </div>

      <h2 id={`${baseId}-heading`} className="signal-panel__title">
        {card.title}
      </h2>
      <p className="signal-panel__desc">{card.description}</p>

      <div
        className="signal-pills signal-pills--tabs"
        role="tablist"
        aria-label={`${card.title} steps`}
      >
        {steps.map((step, i) => {
          const isSelected = i === selectedIndex;
          return (
            <button
              key={step.pill}
              id={`${baseId}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel`}
              tabIndex={isSelected ? 0 : -1}
              className={`signal-pill signal-pill--btn tabular${
                isSelected ? " is-active" : i < selectedIndex ? " is-elapsed" : ""
              }`}
              onClick={() => setSelectedIndex(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {step.pill}
            </button>
          );
        })}
      </div>

      <div className="signal-track" aria-hidden="true">
        <span
          className="signal-track__fill"
          style={{ transform: `scaleX(${progressPct / 100})` }}
        />
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${selectedIndex}`}
        className="signal-readout"
        tabIndex={0}
      >
        <div className="signal-readout__row">
          <span className="signal-readout__key">{active.attemptLabel}</span>
          <span className="signal-readout__val tabular">{active.elapsed}</span>
        </div>
        <p className="signal-readout__state tabular">{active.state}</p>
        <p className="signal-readout__detail">{active.detail}</p>
      </div>
    </section>
  );
}
