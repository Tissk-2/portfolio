"use client";

import { useState } from "react";
import { PauseIcon, PlayIcon, StarFourIcon } from "@/components/Icons";

interface MarqueeBarProps {
  items: string[];
}

export function MarqueeBar({ items }: MarqueeBarProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`marquee${paused ? " marquee--paused" : ""}`}
      role="region"
      aria-label="Core stack highlights"
    >
      <p className="visually-hidden">{items.join(", ")}</p>

      <div className="marquee__viewport" aria-hidden="true">
        <div className="marquee__track">
          {[...items, ...items].map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee__item">
              <StarFourIcon className="marquee__star" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="marquee__toggle"
        aria-pressed={paused}
        aria-label={
          paused ? "Resume scrolling stack bar" : "Pause scrolling stack bar"
        }
        onClick={() => setPaused((prev) => !prev)}
      >
        {paused ? (
          <PlayIcon className="icon-xs" />
        ) : (
          <PauseIcon className="icon-xs" />
        )}
        <span>{paused ? "Play" : "Pause"}</span>
      </button>
    </div>
  );
}
